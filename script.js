 (function () {
  const lightbox = document.getElementById('lightbox');
  const imgEl = document.getElementById('lightbox-img');
  const captionEl = document.getElementById('lightbox-caption');
  const closeBtn = document.querySelector('.lightbox-close');

  function openLightbox(src, caption, alt) {
    imgEl.src = src;
    imgEl.alt = alt || caption || 'Screenshot';
    captionEl.textContent = caption || '';
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    imgEl.src = '';
    captionEl.textContent = '';
    document.body.style.overflow = '';
  }

  document.addEventListener('click', (e) => {
    const link = e.target.closest('.gallery a');
    if (link) {
      e.preventDefault();
      openLightbox(link.getAttribute('href'), link.dataset.caption, link.querySelector('img')?.alt);
    }
    if (e.target === lightbox) {
      // Click outside image closes
      closeLightbox();
    }
  });

  closeBtn.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
  });
})();
