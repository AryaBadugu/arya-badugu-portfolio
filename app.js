(() => {
  'use strict';

  const root = document.documentElement;
  const content = window.PORTFOLIO_CONTENT;
  if (!content) return;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const systemTheme = window.matchMedia('(prefers-color-scheme: light)');
  const mobile = window.matchMedia('(max-width: 700px)');
  const themeButton = document.querySelector('.theme-toggle');
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.site-nav');
  const dialog = document.querySelector('.details-dialog');

  function savedTheme() {
    try { return localStorage.getItem('portfolio-theme'); }
    catch { return null; }
  }
  function setTheme(theme) {
    root.dataset.theme = theme;
    const label = 'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' theme';
    themeButton.setAttribute('aria-label', label);
    themeButton.title = label;
  }
  function followSystemTheme() {
    const saved = savedTheme();
    if (saved !== 'dark' && saved !== 'light') setTheme(systemTheme.matches ? 'light' : 'dark');
  }
  setTheme(root.dataset.theme === 'light' ? 'light' : 'dark');
  themeButton.addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(theme);
    try { localStorage.setItem('portfolio-theme', theme); } catch { /* Storage may be unavailable. */ }
  });
  systemTheme.addEventListener('change', followSystemTheme);
  window.addEventListener('storage', event => {
    if (event.key === 'portfolio-theme') {
      const theme = savedTheme();
      if (theme === 'dark' || theme === 'light') setTheme(theme);
      else followSystemTheme();
    }
  });

  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setMenu(false);
      menuButton.focus();
    }
  });
  document.addEventListener('pointerdown', event => {
    if (nav.classList.contains('is-open') && !nav.contains(event.target) && !menuButton.contains(event.target)) setMenu(false);
  });
  mobile.addEventListener('change', () => setMenu(false));

  const progress = document.querySelector('.scroll-progress span');
  const navLinks = Array.from(nav.querySelectorAll('a'));
  const sections = navLinks.map(link => document.querySelector(link.getAttribute('href')));
  const header = document.querySelector('.site-header');
  let scrollQueued = false;
  function updateScroll() {
    const max = root.scrollHeight - window.innerHeight;
    const fraction = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    progress.style.transform = 'scaleX(' + fraction + ')';
    const offset = header.getBoundingClientRect().height + 40;
    let current = -1;
    sections.forEach((section, index) => {
      if (section && section.getBoundingClientRect().top <= offset) current = index;
    });
    if (max > 0 && fraction > 0.995) current = sections.length - 1;
    navLinks.forEach((link, index) => {
      if (index === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    scrollQueued = false;
  }
  function queueScroll() {
    if (!scrollQueued) {
      scrollQueued = true;
      requestAnimationFrame(updateScroll);
    }
  }
  window.addEventListener('scroll', queueScroll, { passive: true });
  window.addEventListener('resize', queueScroll);
  updateScroll();

  const filters = Array.from(document.querySelectorAll('[data-filter]'));
  const cards = Array.from(document.querySelectorAll('.project-card'));
  const filterStatus = document.querySelector('[data-filter-status]');
  filters.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    let count = 0;
    cards.forEach(card => {
      const matches = filter === 'All' || card.dataset.category === filter;
      card.hidden = !matches;
      if (matches) count++;
    });
    filterStatus.textContent = count + (count === 1 ? ' project' : ' projects') + ' shown';
    queueScroll();
  }));

  let returnFocus = null;
  const closeButton = dialog.querySelector('.dialog-close');
  const dialogContent = dialog.querySelector('.dialog-content');
  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }
  function openProject(card) {
    if (typeof dialog.showModal !== 'function') return false;
    const project = content.projects.find(item => item.id === card.dataset.projectId);
    if (!project) return false;
    const fragment = document.createDocumentFragment();
    fragment.append(element('p', project.category, 'project-index'));
    const title = element('h2', project.name);
    title.id = 'dialog-title';
    fragment.append(title, element('p', project.subtitle), element('p', project.description));
    const chips = element('div', '', 'chips');
    project.stack.forEach(skill => chips.append(element('span', skill, 'chip')));
    fragment.append(chips);
    const link = element('a', (project.url === content.person.github ? 'GitHub profile' : 'Repository') + ' ↗', 'text-link');
    link.href = project.url;
    link.target = '_blank';
    link.rel = 'noopener';
    fragment.append(link);
    dialogContent.replaceChildren(fragment);
    returnFocus = card.querySelector('summary');
    dialog.showModal();
    document.body.classList.add('dialog-open');
    closeButton.focus();
    return true;
  }
  if (typeof dialog.showModal === 'function') {
    cards.forEach(card => {
      const summary = card.querySelector('summary');
      summary.setAttribute('aria-haspopup', 'dialog');
      summary.addEventListener('click', event => {
        if (openProject(card)) event.preventDefault();
      });
      card.addEventListener('click', event => {
        if (!event.target.closest('a, button, summary, details')) openProject(card);
      });
    });
    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
      document.body.classList.remove('dialog-open');
      if (returnFocus) returnFocus.focus();
      returnFocus = null;
    });
    dialog.addEventListener('keydown', event => {
      if (event.key !== 'Tab') return;
      const focusable = Array.from(dialog.querySelectorAll('button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  let pinnedSkill = '';
  let shownSkill = '';
  const projects = Array.from(document.querySelectorAll('[data-project]'));
  const skillResults = element('div', '', 'skill-results');
  skillResults.hidden = true;
  document.querySelector('.skills-grid').after(skillResults);
  const skillButtons = Array.from(document.querySelectorAll('[data-skill]')).map(span => {
    const button = element('button', span.textContent, span.className);
    button.type = 'button';
    button.dataset.skill = span.dataset.skill;
    button.setAttribute('aria-pressed', 'false');
    span.replaceWith(button);
    return button;
  });
  function highlightSkill(skill) {
    if (skill === shownSkill) return;
    shownSkill = skill;
    const matches = [];
    projects.forEach(project => {
      const match = Boolean(skill && project.dataset.skills.split('|').includes(skill));
      project.classList.toggle('skill-match', match);
      if (match) matches.push(project);
    });
    skillResults.replaceChildren();
    skillResults.hidden = !skill;
    if (!skill) return;
    skillResults.append(element('p', 'Projects using ' + skill, 'stack-label'));
    const links = element('div', '', 'skill-result-links');
    matches.forEach(project => {
      const link = element('a', project.querySelector('h3').textContent + ' ↑', 'text-link');
      link.href = '#' + project.id;
      link.addEventListener('click', () => {
        if (project.hidden) document.querySelector('[data-filter="All"]').click();
      });
      links.append(link);
    });
    if (!matches.length) links.append(element('span', 'No matching projects listed.', 'muted'));
    skillResults.append(links);
  }
  skillButtons.forEach(button => {
    const skill = button.dataset.skill;
    button.addEventListener('pointerenter', () => highlightSkill(skill));
    button.addEventListener('pointerleave', () => highlightSkill(pinnedSkill));
    button.addEventListener('focus', () => highlightSkill(skill));
    button.addEventListener('blur', event => {
      if (!skillResults.contains(event.relatedTarget)) highlightSkill(pinnedSkill);
    });
    button.addEventListener('click', () => {
      pinnedSkill = pinnedSkill === skill ? '' : skill;
      skillButtons.forEach(item => item.setAttribute('aria-pressed', String(item.dataset.skill === pinnedSkill)));
      highlightSkill(pinnedSkill);
    });
  });
  skillResults.addEventListener('focusout', event => {
    if (!skillResults.contains(event.relatedTarget) && !skillButtons.includes(event.relatedTarget)) highlightSkill(pinnedSkill);
  });

  const copyButton = document.querySelector('[data-copy-email]');
  const copyStatus = document.querySelector('.copy-status');
  if (copyButton && content.person.email) {
    copyButton.addEventListener('click', async () => {
      try {
        if (!navigator.clipboard) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(content.person.email);
        copyStatus.textContent = 'Email copied.';
      } catch {
        const field = document.createElement('textarea');
        field.value = content.person.email;
        field.setAttribute('readonly', '');
        field.style.position = 'fixed';
        field.style.opacity = '0';
        document.body.append(field);
        field.select();
        let copied = false;
        try { copied = document.execCommand('copy'); } catch { /* Manual copying remains available. */ }
        field.remove();
        copyButton.focus();
        copyStatus.textContent = copied ? 'Email copied.' : 'Please select the email address to copy it.';
      }
    });
  }

  // SVG motion starts only when its diagram enters the viewport.
  const diagrams = Array.from(document.querySelectorAll('svg.diagram')).filter(svg => svg.querySelector('animateMotion'));
  const visibleDiagrams = new Set();
  function updateDiagram(svg) {
    if (typeof svg.pauseAnimations !== 'function') return;
    if (reducedMotion.matches || !visibleDiagrams.has(svg)) {
      svg.pauseAnimations();
      return;
    }
    if (!svg.classList.contains('motion-ready')) {
      svg.querySelectorAll('animateMotion, .particle-fade').forEach(motion => {
        if (typeof motion.beginElementAt === 'function') motion.beginElementAt(Number(motion.dataset.delay || 0));
      });
      svg.classList.add('motion-ready');
    }
    svg.unpauseAnimations();
  }
  if ('IntersectionObserver' in window) {
    const diagramObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) visibleDiagrams.add(entry.target);
        else visibleDiagrams.delete(entry.target);
        updateDiagram(entry.target);
      });
    });
    diagrams.forEach(svg => {
      updateDiagram(svg);
      diagramObserver.observe(svg);
    });
    reducedMotion.addEventListener('change', () => diagrams.forEach(updateDiagram));

    const reveals = Array.from(document.querySelectorAll('[data-reveal]'));
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('reveal-pending');
          entry.target.classList.add('reveal-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px 40px 0px' });
    if (!reducedMotion.matches) {
      reveals.forEach(item => {
        if (item.getBoundingClientRect().top > window.innerHeight + 40) {
          item.classList.add('reveal-pending');
          revealObserver.observe(item);
        }
      });
    }
    document.addEventListener('focusin', event => {
      const item = event.target.closest('.reveal-pending');
      if (item) {
        item.classList.remove('reveal-pending');
        item.classList.add('reveal-visible');
        revealObserver.unobserve(item);
      }
    });
    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches) {
        reveals.forEach(item => {
          item.classList.remove('reveal-pending');
          revealObserver.unobserve(item);
        });
      }
    });
  }
  root.classList.add('js-ready');
})();
