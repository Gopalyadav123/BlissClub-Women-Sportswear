// gallery lightbox script
document.addEventListener('DOMContentLoaded', () => {
  const cards = Array.from(document.querySelectorAll('.gallery .card'));
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.querySelector('.lb-img');
  const lbTitle = document.querySelector('.lb-title');
  const lbDesc = document.querySelector('.lb-desc');
  const lbClose = document.querySelector('.lb-close');

  function openLightbox(card){
    const full = card.dataset.full || card.querySelector('img').src;
    const title = card.dataset.title || '';
    const desc = card.dataset.desc || '';

    lbImg.src = full;
    lbImg.alt = title;
    lbTitle.textContent = title;
    lbDesc.textContent = desc;

    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    // focus close for accessibility
    lbClose.focus();
  }

  function closeLightbox(){
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lbImg.src = '';
  }

  // open on click or Enter key
  cards.forEach(card => {
    card.addEventListener('click', () => openLightbox(card));
    card.addEventListener('keydown', (e) => {
      if(e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(card);
      }
    });
  });

  // close handlers
  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if(e.target === lightbox) closeLightbox();
  });

  // Esc key to close
  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape' && lightbox.getAttribute('aria-hidden') === 'false') {
      closeLightbox();
    }
  });

  // set year in footer
  const y = new Date().getFullYear();
  document.getElementById('year').textContent = y;
});
