"use strict";

// gallery lightbox script
document.addEventListener('DOMContentLoaded', function () {
  var cards = Array.from(document.querySelectorAll('.gallery .card'));
  var lightbox = document.getElementById('lightbox');
  var lbImg = document.querySelector('.lb-img');
  var lbTitle = document.querySelector('.lb-title');
  var lbDesc = document.querySelector('.lb-desc');
  var lbClose = document.querySelector('.lb-close');

  function openLightbox(card) {
    var full = card.dataset.full || card.querySelector('img').src;
    var title = card.dataset.title || '';
    var desc = card.dataset.desc || '';
    lbImg.src = full;
    lbImg.alt = title;
    lbTitle.textContent = title;
    lbDesc.textContent = desc;
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // focus close for accessibility

    lbClose.focus();
  }

  function closeLightbox() {
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    lbImg.src = '';
  } // open on click or Enter key


  cards.forEach(function (card) {
    card.addEventListener('click', function () {
      return openLightbox(card);
    });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(card);
      }
    });
  }); // close handlers

  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox) closeLightbox();
  }); // Esc key to close

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lightbox.getAttribute('aria-hidden') === 'false') {
      closeLightbox();
    }
  }); // set year in footer

  var y = new Date().getFullYear();
  document.getElementById('year').textContent = y;
});
//# sourceMappingURL=script.dev.js.map
