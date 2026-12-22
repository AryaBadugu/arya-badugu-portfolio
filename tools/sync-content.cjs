/* The checked-in HTML is ready to host. Run this only after editing content.js. */
const fs = require('node:fs');
const path = require('node:path');
const content = require('../content.js');
const { hero, featuredVisual } = require('./visuals.cjs');
const root = path.resolve(__dirname, '..');
const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));
const e = escape;
const iconPaths = {
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  external: '<path d="M7 17 17 7M8 7h9v9"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M5 17v4h14v-4"/>',
  moon: '<path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2M19 5l-2 2M7 17l-2 2"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  github: '<path d="M9 19c-4 1-4-2-6-2m12 5v-3.5c0-1 .1-1.5-.5-2 3-.3 6.2-1.5 6.2-6.7 0-1.5-.5-2.7-1.5-3.7.2-.4.7-1.8-.2-3.6 0 0-1.3-.4-4 1.4a13.8 13.8 0 0 0-7 0C5.3 3.1 4 3.5 4 3.5c-.9 1.8-.4 3.2-.2 3.6a5.3 5.3 0 0 0-1.5 3.7c0 5.2 3.2 6.4 6.2 6.7-.4.4-.6 1-.6 2V22"/>',
  linkedin: '<path d="M5 9v11M5 5v.1M10 20V9h4v2c.8-1.5 2.1-2.3 4-2.1 2 .2 3 1.7 3 4V20m-7 0v-6"/><circle cx="5" cy="5" r="1.4"/>'
};
function icon(name) {
  return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + iconPaths[name] + '</svg>';
}
function external(url, label, className = '') {
  return '<a class="' + className + '" href="' + e(url) + '" target="_blank" rel="noopener">' + label + '</a>';
}
function resume(label, className = '') {
  return '<a class="' + className + '" href="' + e(content.person.resume) + '" download>' + label + '</a>';
}
function chips(items, className = '') {
  return items.map(item => '<span class="chip ' + className + '">' + e(item) + '</span>').join('');
}
function skillData(items) { return e(items.join('|')); }
function heading(number, kicker, title, description = '') {
  return '<div class="section-heading" data-reveal><p class="section-kicker"><span>' + number + '</span> / ' + e(kicker) + '</p>' +
    '<h2>' + e(title) + '</h2>' + (description ? '<p class="section-intro">' + e(description) + '</p>' : '') + '</div>';
}
function featured(p, index) {
  return '<article class="featured-row ' + (index % 2 ? 'reverse' : '') + '" id="' + e(p.id) + '" data-project data-skills="' + skillData(p.stack) + '" data-reveal>' +
    '<div class="featured-art">' + featuredVisual(p.kind) + '</div><div class="featured-copy">' +
    '<p class="project-index">0' + (index + 1) + ' / ' + e(p.category) + '</p><h3>' + e(p.name) + '</h3><p class="project-subtitle">' + e(p.subtitle) + '</p>' +
    '<dl class="project-facts"><div><dt>Problem</dt><dd>' + e(p.problem) + '</dd></div>' +
    '<div><dt>What I built</dt><dd>' + e(p.built) + '</dd></div><div><dt>Result</dt><dd>' + e(p.result) + '</dd></div></dl>' +
    '<div class="stack"><span class="stack-label">Stack</span><div class="chips">' + chips(p.stack.filter(s => s !== 'Python')) + '</div></div>' +
    '<div class="project-links">' + external(p.url, 'GitHub profile ' + icon('external'), 'text-link') +
    (p.demo ? external(p.demo, 'Live demo ' + icon('external'), 'text-link') : '') + '</div></div></article>';
}
function card(p, index) {
  return '<article class="project-card" data-project data-project-id="' + e(p.id) + '" data-category="' + e(p.category) + '" data-skills="' + skillData(p.stack) + '">' +
    '<div class="card-top"><span class="category">' + e(p.category) + '</span><span class="card-number">0' + (index + 1) + '</span></div>' +
    '<h3>' + e(p.name) + '</h3><p class="card-subtitle">' + e(p.subtitle) + '</p>' +
    '<div class="chips card-chips">' + chips(p.stack.filter(s => s !== 'Python')) + '</div>' +
    '<details class="project-fallback" data-project-details><summary>Project details ' + icon('arrow') + '</summary>' +
    '<div class="fallback-content"><p>' + e(p.description) + '</p>' + external(p.url, 'GitHub profile ' + icon('external'), 'text-link') + '</div></details></article>';
}
function nav() {
  return ['Work', 'Experience', 'Skills', 'About', 'Contact'].map(name =>
    '<a href="#' + name.toLowerCase() + '">' + name + '</a>').join('');
}
function page() {
  const p = content.person;
  const social = external(p.github, icon('github') + ' GitHub', 'button button-quiet');
  const linkedin = p.linkedin ? external(p.linkedin, icon('linkedin') + ' LinkedIn', 'button button-quiet') :
    '<span class="button button-quiet is-disabled" aria-disabled="true" title="LinkedIn link pending">' + icon('linkedin') + ' LinkedIn</span>';
  const email = p.email ?
    '<a class="contact-value" href="mailto:' + e(p.email) + '">' + e(p.email) + '</a><button class="small-button" type="button" data-copy-email>' + icon('copy') + ' Copy</button>' :
    '<span class="contact-value muted">Email address pending</span><button class="small-button" type="button" disabled>' + icon('copy') + ' Copy</button>';
  const linkedContact = p.linkedin ? external(p.linkedin, 'LinkedIn ' + icon('external'), 'text-link') :
    '<span class="pending-link">LinkedIn link pending</span>';
  return [
    '<!doctype html>', '<html lang="en" data-theme="dark">', '<head>',
    '<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">',
    '<script>(function(){var t;try{t=localStorage.getItem("portfolio-theme")}catch(e){}if(t!=="light"&&t!=="dark"){t=window.matchMedia&&matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"}document.documentElement.dataset.theme=t})()</script>',
    '<title>' + e(p.name) + ' | AI &amp; Data Science Portfolio</title>',
    '<meta name="description" content="Arya Badugu’s portfolio of machine learning, data pipelines and agentic AI projects.">',
    '<meta name="theme-color" content="#101713">',
    '<link rel="canonical" href="' + e(p.canonical) + '">',
    '<meta property="og:type" content="website"><meta property="og:title" content="' + e(p.name) + ' | AI &amp; Data Science Portfolio">',
    '<meta property="og:description" content="Machine learning, data pipelines and agentic AI projects."><meta property="og:url" content="' + e(p.canonical) + '">',
    '<meta name="twitter:card" content="summary"><meta name="twitter:title" content="' + e(p.name) + ' | AI &amp; Data Science Portfolio">',
    '<meta name="twitter:description" content="Machine learning, data pipelines and agentic AI projects.">',
    '<link rel="icon" type="image/svg+xml" href="assets/favicon.svg"><link rel="stylesheet" href="styles.css">',
    '<script type="application/ld+json">' + JSON.stringify({
      '@context': 'https://schema.org', '@type': 'Person', name: p.name,
      url: p.canonical, sameAs: [p.github, p.linkedin].filter(Boolean),
      affiliation: { '@type': 'CollegeOrUniversity', name: 'SIES Graduate School of Technology' },
      address: { '@type': 'PostalAddress', addressLocality: 'Navi Mumbai', addressCountry: 'India' }
    }).replace(/</g, '\\u003c') + '</script>',
    '<script src="content.js" defer></script><script src="app.js" defer></script>', '</head><body>',
    '<a class="skip-link" href="#main">Skip to content</a><div class="scroll-progress" aria-hidden="true"><span></span></div>',
    '<header class="site-header"><div class="header-inner wrap">',
    '<a class="brand" href="#top" aria-label="' + e(p.name) + ', home"><span class="brand-mark">' + e(p.initials) + '</span><span class="brand-name">' + e(p.name) + '</span></a>',
    '<nav class="site-nav" id="site-nav" aria-label="Main navigation">' + nav() + '</nav>',
    '<div class="header-actions"><button class="icon-button theme-toggle" type="button" aria-label="Switch to light theme" title="Switch theme"><span class="theme-sun">' + icon('sun') + '</span><span class="theme-moon">' + icon('moon') + '</span></button>',
    resume(icon('download') + ' Resume', 'button button-outline header-resume'),
    '<button class="icon-button menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Open menu">' + icon('menu') + '</button></div>',
    '</div></header>',
    '<main id="main"><section class="hero wrap" id="top" aria-labelledby="hero-title"><div class="hero-grid">',
    '<div class="hero-copy"><p class="eyebrow"><span></span>' + e(p.eyebrow) + '</p><h1 id="hero-title">' + e(p.name) + '</h1>',
    '<p class="hero-tagline">' + e(p.tagline) + '</p><p class="hero-pitch">' + e(p.pitch) + '</p>',
    '<div class="hero-actions"><a class="button button-primary" href="#work">View Projects ' + icon('arrow') + '</a>',
    resume(icon('download') + ' Download Resume', 'button button-outline'), social, linkedin + '</div></div>',
    '<div class="hero-art">' + hero() + '</div></div>',
    '<div class="stats-strip" aria-label="Portfolio highlights">' + content.stats.map(s =>
      '<div class="stat"><strong>' + e(s.value) + '</strong><span>' + e(s.label) + '</span></div>').join('') + '</div></section>',
    '<section class="section wrap" id="work">' + heading('01', 'Selected projects', 'Featured work', 'A closer look at streaming data, assistive ML and agentic RAG.') +
    '<div class="featured-list">' + content.featured.map(featured).join('') + '</div></section>',
    '<section class="section section-band" id="projects"><div class="wrap">' + heading('02', 'Project index', 'More projects') +
    '<div class="filters" role="group" aria-label="Filter projects">' + ['All', 'ML', 'Data', 'GenAI'].map((f, i) =>
      '<button type="button" data-filter="' + f + '" aria-pressed="' + (i === 0) + '">' + f + '</button>').join('') + '</div>' +
    '<p class="sr-only" data-filter-status aria-live="polite"></p><div class="project-grid">' + content.projects.map(card).join('') + '</div></div></section>',
    '<section class="section wrap" id="experience">' + heading('03', 'Career', 'Experience') +
    '<div class="timeline">' + content.experience.map(x =>
      '<article class="timeline-item" data-reveal><p class="timeline-date">' + e(x.date) + '</p><div><h3>' + e(x.role) + '</h3><p class="organization">' + e(x.organization) + '</p><p>' + e(x.detail) + '</p></div></article>').join('') + '</div></section>',
    '<section class="section section-band" id="skills"><div class="wrap">' + heading('04', 'Toolkit', 'Skills', 'Explore a skill to highlight the projects that use it.') +
    '<div class="skills-grid">' + content.skills.map(group => '<div class="skill-group" data-reveal><h3>' + e(group.name) + '</h3><div class="chips">' +
      group.items.map(s => '<span class="chip skill-chip" data-skill="' + e(s) + '">' + e(s) + '</span>').join('') + '</div></div>').join('') + '</div></div></section>',
    '<section class="section wrap" id="achievements">' + heading('05', 'Recognition', 'Achievements & certifications') +
    '<div class="achievement-grid">' + content.achievements.map(a => '<article class="achievement-card" data-reveal><span class="achievement-date">' +
      e(a.date || 'NPTEL') + '</span><h3>' + e(a.title) + '</h3><p>' + e(a.detail) + '</p></article>').join('') + '</div></section>',
    '<section class="section section-band" id="about"><div class="wrap about-grid">' +
    '<div>' + heading('06', 'Background', 'About me') + '</div><div class="about-copy" data-reveal><p>' + e(p.about) + '</p>' +
    '<div class="about-meta"><span>' + e(p.location) + '</span><span>' + e(p.education) + '</span></div></div></div></section>',
    '<section class="section wrap contact-section" id="contact">' + heading('07', 'Get in touch', 'Contact') +
    '<div class="contact-grid" data-reveal><div class="contact-email"><span class="stack-label">Email</span><div class="email-line">' + email + '</div><span class="copy-status" aria-live="polite"></span></div>' +
    '<div class="contact-links">' + linkedContact + external(p.github, 'GitHub ' + icon('external'), 'text-link') +
    resume('Download resume ' + icon('download'), 'text-link') + '</div></div></section></main>',
    '<footer class="site-footer"><div class="wrap footer-inner"><span>' + e(p.name) + '</span><a href="#top">Back to top ↑</a></div></footer>',
    '<dialog class="details-dialog" aria-labelledby="dialog-title"><div class="dialog-inner"><button class="icon-button dialog-close" type="button" aria-label="Close project details">' + icon('close') + '</button><div class="dialog-content"></div></div></dialog>',
    '</body></html>'
  ].join('\n');
}
function notFound() {
  return '<!doctype html>\n<html lang="en" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>Page not found | ' + e(content.person.name) + '</title><link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">' +
    '<link rel="stylesheet" href="/styles.css"></head><body><main class="wrap not-found"><p class="eyebrow"><span></span>404</p>' +
    '<h1>Page not found</h1><p>The page you requested is unavailable.</p><a class="button button-primary" href="/">Return to portfolio →</a></main></body></html>\n';
}
fs.writeFileSync(path.join(root, 'index.html'), page() + '\n');
fs.writeFileSync(path.join(root, '404.html'), notFound());
fs.writeFileSync(path.join(root, 'robots.txt'), 'User-agent: *\nAllow: /\n\nSitemap: ' + content.person.canonical + 'sitemap.xml\n');
fs.writeFileSync(path.join(root, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>' + e(content.person.canonical) + '</loc></url></urlset>\n');
