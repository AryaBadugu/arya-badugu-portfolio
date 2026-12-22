/* Optional browser checks. Requires a locally installed Microsoft Edge. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const candidates = [
  process.env.EDGE_PATH,
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
].filter(Boolean);
const edge = candidates.find(file => fs.existsSync(file));
if (!edge) {
  console.error('Microsoft Edge was not found. Set EDGE_PATH to its executable.');
  process.exit(1);
}

const files = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/index.html': ['index.html', 'text/html; charset=utf-8'],
  '/404.html': ['404.html', 'text/html; charset=utf-8'],
  '/styles.css': ['styles.css', 'text/css; charset=utf-8'],
  '/content.js': ['content.js', 'text/javascript; charset=utf-8'],
  '/app.js': ['app.js', 'text/javascript; charset=utf-8'],
  '/assets/favicon.svg': ['assets/favicon.svg', 'image/svg+xml']
};
const server = http.createServer((request, response) => {
  const route = new URL(request.url, 'http://localhost').pathname;
  const entry = files[route];
  if (!entry) {
    response.writeHead(404);
    response.end('Not found');
    return;
  }
  response.writeHead(200, { 'Content-Type': entry[1] });
  fs.createReadStream(path.join(root, entry[0])).pipe(response);
});
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
let browser;
let socket;
let profile;
let browserOutput = '';
let nextId = 0;
const pending = new Map();
const errors = [];

function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++nextId;
    const timer = setTimeout(() => {
      pending.delete(id);
      reject(new Error('Timed out: ' + method));
    }, 25000);
    pending.set(id, { resolve, reject, timer });
    socket.send(JSON.stringify({ id, method, params }));
  });
}
async function evaluate(expression) {
  const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
  if (result.exceptionDetails) throw new Error(result.exceptionDetails.text);
  return result.result.value;
}
async function waitFor(expression) {
  for (let i = 0; i < 200; i++) {
    try { if (await evaluate(expression)) return; } catch { /* Navigation can replace the context. */ }
    await sleep(100);
  }
  let state = '';
  try {
    state = JSON.stringify(await evaluate('({url:location.href,ready:document.readyState,classes:document.documentElement.className,content:!!window.PORTFOLIO_CONTENT,theme:document.documentElement.dataset.theme})'));
  } catch { /* The page may still be navigating. */ }
  throw new Error('Condition not reached: ' + expression + ' ' + state + ' ' + errors.join(' | '));
}
async function viewport(width, height = 900) {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
}
async function theme(value) {
  await send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-color-scheme', value }, { name: 'prefers-reduced-motion', value: 'no-preference' }]
  });
}
async function screenshot(name) {
  if (!process.argv.includes('--screenshots')) return;
  const directory = path.join(root, '.preview');
  fs.mkdirSync(directory, { recursive: true });
  const result = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  fs.writeFileSync(path.join(directory, name + '.png'), Buffer.from(result.data, 'base64'));
}
async function main() {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = 'http://127.0.0.1:' + server.address().port;
  profile = fs.mkdtempSync(path.join(os.tmpdir(), 'portfolio-browser-'));
  browser = spawn(edge, [
    '--headless=new', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
    '--remote-debugging-port=0', '--user-data-dir=' + profile, base + '/?boot=1'
  ], { windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] });
  browser.stdout.on('data', data => { browserOutput += data; });
  browser.stderr.on('data', data => { browserOutput += data; });
  let browserError;
  browser.on('error', error => { browserError = error; });
  let port;
  for (let i = 0; i < 150; i++) {
    if (browserError) throw browserError;
    const match = browserOutput.match(/DevTools listening on ws:\/\/127\.0\.0\.1:(\d+)\//);
    if (match) { port = match[1]; break; }
    await sleep(100);
  }
  if (!port) throw new Error('Edge did not start. ' + browserOutput.slice(-600));
  let target;
  for (let i = 0; i < 100 && !target; i++) {
    const targets = await (await fetch('http://127.0.0.1:' + port + '/json/list')).json();
    target = targets.find(item => item.type === 'page' && item.url.startsWith(base));
    if (!target) await sleep(100);
  }
  assert.ok(target, 'A browser page is available');
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener('open', resolve, { once: true });
    socket.addEventListener('error', reject, { once: true });
  });
  socket.addEventListener('message', event => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const task = pending.get(message.id);
      clearTimeout(task.timer);
      pending.delete(message.id);
      if (message.error) task.reject(new Error(message.error.message));
      else task.resolve(message.result);
    }
    if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails.text);
    if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') errors.push('console.error');
    if (message.method === 'Log.entryAdded' && message.params.entry.level === 'error') errors.push(message.params.entry.text);
  });
  await send('Page.enable');
  await send('Runtime.enable');
  await send('Log.enable');
  await waitFor('document.readyState === "complete" && document.documentElement.classList.contains("js-ready")');

  for (const width of [375, 768, 1440]) {
    for (const color of ['dark', 'light']) {
      await viewport(width);
      await theme(color);
      await waitFor('document.documentElement.dataset.theme === ' + JSON.stringify(color));
      await sleep(750);
      const state = await evaluate('({ theme: document.documentElement.dataset.theme, width: innerWidth, scrollWidth: document.documentElement.scrollWidth, headings: document.querySelectorAll("h1").length, cards: document.querySelectorAll(".project-card").length })');
      assert.equal(state.theme, color);
      assert.equal(state.width, width);
      assert.ok(state.scrollWidth <= width, 'Horizontal overflow at ' + width + ' ' + color + ': ' + state.scrollWidth);
      assert.equal(state.headings, 1);
      assert.equal(state.cards, 6);
      await screenshot(width + '-' + color);
      console.log('PASS ' + width + 'px ' + color + ' theme');
    }
  }

  await evaluate('document.querySelector(\'[data-filter="GenAI"]\').click()');
  assert.equal(await evaluate('document.querySelectorAll(".project-card:not([hidden])").length'), 4);
  await evaluate('document.querySelector(\'[data-filter="All"]\').click()');
  await evaluate('document.querySelector(".project-card summary").click()');
  assert.equal(await evaluate('document.querySelector("dialog").open'), true);
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
  await waitFor('document.activeElement === document.querySelector("dialog a")');
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9 });
  await waitFor('document.activeElement === document.querySelector(".dialog-close")');
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'Escape', code: 'Escape', windowsVirtualKeyCode: 27 });
  await waitFor('!document.querySelector("dialog").open');
  await waitFor('document.activeElement === document.querySelector(".project-card summary")');
  await evaluate('document.querySelector(\'button[data-skill="PySpark"]\').click()');
  assert.equal(await evaluate('document.querySelectorAll(".skill-match").length'), 1);
  await evaluate('document.querySelector(".theme-toggle").click()');
  assert.equal(await evaluate('document.documentElement.dataset.theme'), 'dark');
  await send('Page.reload');
  await waitFor('document.documentElement.classList.contains("js-ready")');
  assert.equal(await evaluate('document.documentElement.dataset.theme'), 'dark');
  console.log('PASS filters, dialog, Escape, focus return, skill highlighting and theme persistence');

  if (process.argv.includes('--screenshots')) {
    for (const id of ['nexusguard', 'neurocursor', 'grantscout', 'projects']) {
      await evaluate('document.getElementById(' + JSON.stringify(id) + ').scrollIntoView({behavior:"instant",block:"start"})');
      await sleep(500);
      await screenshot(id + '-dark');
    }
  }
  await send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-color-scheme', value: 'dark' }, { name: 'prefers-reduced-motion', value: 'reduce' }]
  });
  assert.equal(await evaluate('getComputedStyle(document.querySelector(".flow-particle")).display'), 'none');
  console.log('PASS reduced-motion presentation');

  await viewport(375);
  await evaluate('document.querySelector(".menu-toggle").click()');
  assert.equal(await evaluate('document.querySelector(".menu-toggle").getAttribute("aria-expanded")'), 'true');
  await evaluate('document.querySelector(".site-nav a").click()');
  assert.equal(await evaluate('document.querySelector(".menu-toggle").getAttribute("aria-expanded")'), 'false');
  console.log('PASS mobile menu');

  await send('Emulation.setScriptExecutionDisabled', { value: true });
  await send('Page.reload');
  await waitFor('document.readyState === "complete" && !document.documentElement.classList.contains("js-ready")');
  const fallback = await evaluate('({ ready: document.documentElement.classList.contains("js-ready"), sections: [...document.querySelectorAll("main section")].every(x => getComputedStyle(x).display !== "none" && getComputedStyle(x).opacity !== "0"), cards: document.querySelectorAll(".project-card:not([hidden])").length })');
  assert.equal(fallback.ready, false);
  assert.equal(fallback.sections, true);
  assert.equal(fallback.cards, 6);
  console.log('PASS no-JavaScript content fallback');
  await send('Emulation.setScriptExecutionDisabled', { value: false });
  assert.deepEqual(errors, [], 'Browser console errors');
  console.log('PASS no browser console errors');
}
main().catch(error => {
  console.error(error);
  process.exitCode = 1;
}).finally(async () => {
  if (socket && socket.readyState === WebSocket.OPEN) {
    try { socket.send(JSON.stringify({ id: ++nextId, method: 'Browser.close' })); } catch { /* Browser may already be closing. */ }
    await sleep(700);
    socket.close();
  }
  if (browser && browser.exitCode === null) {
    browser.kill();
    await sleep(500);
  }
  server.close();
  if (profile && path.dirname(path.resolve(profile)) === path.resolve(os.tmpdir()) && path.basename(profile).startsWith('portfolio-browser-')) {
    try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 3, retryDelay: 200 }); } catch { /* Edge may still be releasing files. */ }
  }
});
