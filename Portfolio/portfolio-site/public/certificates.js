(() => {
  const collectionToggle = document.querySelector('.certificate-collection-toggle');
  const collection = document.getElementById('certificate-collection');
  if (collectionToggle && collection) {
    collection.hidden = true;
    collectionToggle.hidden = false;
    collectionToggle.setAttribute('aria-expanded', 'false');
    collectionToggle.addEventListener('click', () => {
      const expanded = collection.hidden;
      collection.hidden = !expanded;
      collectionToggle.setAttribute('aria-expanded', String(expanded));
      collectionToggle.textContent = expanded ? 'Hide certificates' : 'See certificates';
    });
  }

  const dialog = document.getElementById('certificate-viewer');
  const previews = [...document.querySelectorAll('[data-certificate]')];
  if (!dialog || typeof dialog.showModal !== 'function' || !previews.length) return;

  const image = document.getElementById('certificate-viewer-image');
  const scan = image.closest('.certificate-scan');
  const canvas = dialog.querySelector('.certificate-canvas');
  const title = document.getElementById('certificate-viewer-title');
  const meta = document.getElementById('certificate-viewer-meta');
  const pdf = document.getElementById('certificate-viewer-pdf');
  const position = document.getElementById('certificate-position');
  const previous = dialog.querySelector('[data-certificate-previous]');
  const next = dialog.querySelector('[data-certificate-next]');
  const zoom = dialog.querySelector('[data-certificate-zoom]');
  let selected = 0;
  let opener;

  function resetZoom() {
    canvas.classList.remove('is-zoomed');
    zoom.textContent = 'Zoom in';
    zoom.setAttribute('aria-pressed', 'false');
    canvas.scrollTo(0, 0);
  }

  function showCertificate(index) {
    selected = index;
    const preview = previews[index];
    const card = preview.closest('.certificate-card');
    const thumbnail = preview.querySelector('img');
    title.textContent = card.querySelector('h3').textContent;
    meta.textContent = card.querySelector('.certificate-meta').textContent;
    image.src = preview.dataset.image;
    image.alt = thumbnail.alt;
    scan.style.cssText = preview.querySelector('.certificate-scan').style.cssText;
    pdf.href = preview.href;
    position.textContent = `${index + 1} of ${previews.length}`;
    previous.disabled = index === 0;
    next.disabled = index === previews.length - 1;
    resetZoom();
  }

  previews.forEach((preview, index) => {
    preview.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = preview;
      showCertificate(index);
      dialog.showModal();
    });
  });

  previous.addEventListener('click', () => {
    if (selected > 0) {
      showCertificate(selected - 1);
      if (previous.disabled) next.focus();
    }
  });
  next.addEventListener('click', () => {
    if (selected < previews.length - 1) {
      showCertificate(selected + 1);
      if (next.disabled) previous.focus();
    }
  });
  zoom.addEventListener('click', () => {
    const enlarged = canvas.classList.toggle('is-zoomed');
    zoom.textContent = enlarged ? 'Fit to view' : 'Zoom in';
    zoom.setAttribute('aria-pressed', String(enlarged));
    canvas.scrollTo(0, 0);
  });
  dialog.querySelector('[data-certificate-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    image.removeAttribute('src');
    opener?.focus({ preventScroll: true });
  });
  window.addEventListener('popstate', () => { if (dialog.open) dialog.close(); });
  window.addEventListener('hashchange', () => { if (dialog.open) dialog.close(); });
})();
