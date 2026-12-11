(() => {
  const main = document.querySelector('.portfolio-main');
  const panels = [...main.querySelectorAll(':scope > section[id]')];
  const navigation = document.querySelector('.section-nav');
  const links = [...navigation.querySelectorAll('[data-view]')];
  const menu = document.querySelector('.section-menu');
  const currentView = document.getElementById('current-view');
  const names = new Map(links.map(link => [link.dataset.view, link.textContent.trim()]));
  const compactLayout = window.matchMedia('(max-width: 900px)');

  function closeMenu() {
    document.body.classList.remove('sections-open');
    menu.setAttribute('aria-expanded', 'false');
  }

  function showView(id, moveFocus = false) {
    const selected = panels.find(panel => panel.id === id) || panels[0];

    for (const panel of panels) panel.hidden = panel !== selected;
    for (const link of links) {
      if (link.dataset.view === selected.id) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }

    currentView.textContent = names.get(selected.id);
    document.title = `${names.get(selected.id)} — Terenz Exaltado`;
    main.scrollTop = 0;
    closeMenu();

    if (moveFocus) {
      const heading = selected.querySelector('h1, h2');
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
  }

  function locationView() {
    const id = location.hash.slice(1);
    if (id === 'main') {
      main.focus({ preventScroll: true });
      return;
    }
    showView(id, true);
  }

  // Enhance the document only after every section has been identified.
  // Without JavaScript, the full portfolio and ordinary anchor links still work.
  showView(location.hash.slice(1));
  document.documentElement.classList.add('portfolio-app');

  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute('href').slice(1);
    if (!names.has(id)) return;

    event.preventDefault();
    if (location.hash !== `#${id}`) history.pushState(null, '', `#${id}`);
    showView(id, true);
  });

  menu.addEventListener('click', () => {
    const open = menu.getAttribute('aria-expanded') !== 'true';
    document.body.classList.toggle('sections-open', open);
    menu.setAttribute('aria-expanded', String(open));
    if (open) navigation.querySelector('[aria-current]')?.focus();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menu.focus();
    }
  });

  document.addEventListener('click', event => {
    if (!event.target.closest('.portfolio-sidebar, .section-menu')) closeMenu();
  });

  document.addEventListener('focusin', event => {
    if (!event.target.closest('.portfolio-sidebar, .section-menu')) closeMenu();
  });

  compactLayout.addEventListener('change', () => {
    const focusedSidebar = document.activeElement.closest('.portfolio-sidebar');
    closeMenu();
    if (compactLayout.matches && focusedSidebar) menu.focus();
  });

  window.addEventListener('popstate', locationView);
  window.addEventListener('hashchange', locationView);
})();
