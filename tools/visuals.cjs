const icons = {
  ingest: '<ellipse cx="0" cy="-9" rx="11" ry="4"/><path d="M-11-9v16c0 5 22 5 22 0V-9M-11-1c0 5 22 5 22 0"/>',
  stream: '<path d="M-12-8h15c5 0 5 6 10 6M-12 0h10c5 0 5 6 11 6M-12 8h8"/>',
  model: '<circle cx="-10" cy="-8" r="3"/><circle cx="-10" cy="8" r="3"/><circle cx="0" cy="0" r="3"/><circle cx="10" cy="-8" r="3"/><circle cx="10" cy="8" r="3"/><path d="m-7-7 5 5m-5 9 5-5m4-4 5-5m-5 9 5 5"/>',
  serve: '<rect x="-11" y="-10" width="22" height="8" rx="2"/><rect x="-11" y="3" width="22" height="8" rx="2"/><path d="M-7-6h2m-2 13h2m5-13h7m-7 13h7"/>',
  document: '<path d="M-8-12H3l6 6v18H-8zM3-12v6h6M-4 0h9m-9 5h9"/>',
  embed: '<path d="m-11-6 11-6 11 6L0 0zM-11 0 0 6l11-6M-11 6 0 12l11-6"/>',
  match: '<path d="m-10 0 7 7 14-15"/><circle cx="0" cy="0" r="13"/>'
};
const escape = value => String(value).replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[char]));

function node(x, y, label, icon, size = 48) {
  const half = size / 2;
  return '<g transform="translate(' + x + ' ' + y + ')">' +
    '<rect class="diagram-node" x="-' + half + '" y="-' + half + '" width="' + size + '" height="' + size + '" rx="12"/>' +
    '<g class="diagram-icon" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7">' + icons[icon] + '</g>' +
    '<text class="diagram-label" y="' + (half + 21) + '" text-anchor="middle">' + escape(label) + '</text></g>';
}

function particle(path, duration, delay, className = '', radius = 3.5) {
  return '<circle class="flow-particle ' + className + '" r="' + radius + '" opacity="0">' +
    '<animateMotion dur="' + duration + 's" begin="indefinite" data-delay="' + delay + '" repeatCount="indefinite" path="' + path + '"/>' +
    '<animate class="particle-fade" attributeName="opacity" values="0;1;1;0" keyTimes="0;0.08;0.92;1" dur="' + duration + 's" begin="indefinite" data-delay="' + delay + '" repeatCount="indefinite"/></circle>';
}
function motion(path, duration, delay) {
  return particle(path, duration, delay);
}

function hero(labels) {
  const paths = [
    'M89 143 H109 Q124 143 124 128 V93 Q124 78 139 78 H177',
    'M225 78 H244 Q259 78 259 93 V128 Q259 143 274 143 H313',
    'M361 143 H380 Q395 143 395 128 V93 Q395 78 410 78 H449'
  ];
  const compactPaths = [
    'M74 36 H212',
    'M254 36 H286 Q300 36 300 50 V78 Q300 92 286 92 H67 Q53 92 53 106 V109',
    'M74 130 H212'
  ];
  const compact = '<svg class="diagram hero-diagram hero-diagram-compact" viewBox="0 0 320 181" aria-hidden="true">' +
    compactPaths.map(p => '<path class="diagram-wire" d="' + p + '"/>').join('') +
    node(53, 36, labels.stages[0], 'ingest', 42) + node(233, 36, labels.stages[1], 'stream', 42) +
    node(53, 130, labels.stages[2], 'model', 42) + node(233, 130, labels.stages[3], 'serve', 42) +
    compactPaths.map((p, i) => motion(p, 2.4, i * 0.55)).join('') + '</svg>';
  return '<div class="visual-panel hero-visual" role="img" aria-label="' + escape(labels.title + ': ' + labels.stages.join(', ')) + '">' +
    '<div class="visual-header"><span class="visual-title"><span class="status-dot"></span>' + escape(labels.title) + '</span><span class="visual-meta">' + escape(labels.meta) + '</span></div>' +
    '<svg class="diagram hero-diagram hero-diagram-wide" viewBox="0 0 540 220" aria-hidden="true">' +
    paths.map(p => '<path class="diagram-wire" d="' + p + '"/>').join('') +
    node(65, 143, labels.stages[0], 'ingest') + node(201, 78, labels.stages[1], 'stream') +
    node(337, 143, labels.stages[2], 'model') + node(473, 78, labels.stages[3], 'serve') +
    paths.map((p, i) => motion(p, 2.4, i * 0.55)).join('') + '</svg>' + compact +
    '<div class="visual-footer"><span>' + escape(labels.input) + '</span><span class="visual-rule"></span><span>' + escape(labels.output) + '</span></div></div>';
}

function architecture(labels) {
  const nodes = labels.nodes;
  const paths = ['M109 95 H158', 'M238 95 H286', 'M366 95 H413'];
  const box = (x, title, sub, icon) => '<g transform="translate(' + x + ' 95)"><rect class="diagram-node" x="-40" y="-38" width="80" height="76" rx="10"/>' +
    '<g class="diagram-icon" transform="translate(0 -12)" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6">' + icons[icon] + '</g>' +
    '<text class="diagram-label" text-anchor="middle" y="16">' + escape(title) + '</text><text class="diagram-small" text-anchor="middle" y="30">' + escape(sub) + '</text></g>';
  return '<svg class="diagram project-diagram" viewBox="0 0 500 190" aria-hidden="true">' +
    paths.map(p => '<path class="diagram-wire" d="' + p + '"/>').join('') +
    box(69, ...nodes[0], 'ingest') + box(198, ...nodes[1], 'stream') +
    box(326, ...nodes[2], 'model') + box(453, ...nodes[3], 'serve') +
    paths.map((p, i) => motion(p, 1.8, i * 0.4)).join('') + '</svg>';
}

function cursor(labels) {
  const raw = 'M28 143 L40 123 49 137 57 110 65 119 78 91 88 103 99 78 111 91 123 61 135 81 146 53 158 70 170 51 184 72 195 56 206 80 218 60 233 86 244 76 257 98 269 78 281 99 294 84 306 111 319 94 330 115 343 93 354 111 367 84 379 97 391 71 402 89 415 61 426 77 438 52 448 69 460 47 472 56';
  const smooth = 'M28 143 C80 110 120 60 165 61 S233 90 280 94 S331 112 369 89 S425 65 472 54';
  return '<svg class="diagram project-diagram cursor-diagram" viewBox="0 0 500 210" aria-hidden="true">' +
    '<path class="plot-grid" d="M25 35H475M25 75H475M25 115H475M25 155H475M65 20V170M145 20V170M225 20V170M305 20V170M385 20V170M465 20V170"/>' +
    '<path class="raw-path" d="' + raw + '"/><path class="smooth-path" d="' + smooth + '"/>' +
    particle(raw, 4, 0, 'raw-point', 4) + particle(smooth, 4, 0, 'plot-point', 5) +
    '<g class="diagram-small"><path class="raw-path" d="M35 190h20"/><text x="64" y="194">' + escape(labels.raw) + '</text><path class="smooth-path" d="M125 190h20"/><text x="154" y="194">' + escape(labels.smooth) + '</text></g></svg>';
}

function grants(labels) {
  const paths = ['M104 85 H177', 'M239 85 H312'];
  return '<svg class="diagram project-diagram" viewBox="0 0 400 160" aria-hidden="true">' +
    paths.map(p => '<path class="diagram-wire" d="' + p + '"/>').join('') +
    node(75, 85, labels.nodes[0], 'document', 56) + node(210, 85, labels.nodes[1], 'embed', 56) + node(345, 85, labels.nodes[2], 'match', 56) +
    paths.map((p, i) => motion(p, 2, i * 0.6)).join('') + '</svg>';
}

function featuredVisual(kind, visualLabels) {
  const render = { architecture, cursor, grants };
  const labels = visualLabels[kind];
  return '<div class="visual-panel project-visual" role="img" aria-label="' + escape(labels.title + '. ' + labels.caption + '.') + '">' +
    '<div class="visual-header"><span class="visual-title"><span class="status-dot"></span>' + escape(labels.title) + '</span></div>' +
    render[kind](labels) + '<div class="visual-footer"><span>' + escape(labels.caption) + '</span></div></div>';
}

module.exports = { hero, featuredVisual };
