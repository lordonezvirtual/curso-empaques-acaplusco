/**
 * Controlador Interactivo del Módulo 7: Taller Integrador Automatizado (Presencial)
 * Plataforma IA en Impresión y Empaques - ACAPLUSCO S.A.S.
 */

window.AppModule7 = (function () {
  let currentSlide = 1;
  const totalSlides = 5;

  function init() {
    setupEventListeners();
  }

  function setupEventListeners() {
    const prevBtn = document.getElementById('mod7-prev-slide-btn');
    const nextBtn = document.getElementById('mod7-next-slide-btn');

    if (prevBtn) prevBtn.addEventListener('click', () => changeSlide(-1));
    if (nextBtn) nextBtn.addEventListener('click', () => changeSlide(1));
  }

  function changeSlide(direction) {
    const targetSlide = currentSlide + direction;
    if (targetSlide < 1 || targetSlide > totalSlides) return;

    const currentElem = document.getElementById(`mod7-slide-${currentSlide}`);
    const nextElem = document.getElementById(`mod7-slide-${targetSlide}`);

    currentSlide = targetSlide;

    if (window.AppAnimations) {
      window.AppAnimations.transitionSlide(currentElem, nextElem, direction > 0 ? 'next' : 'prev');
    } else {
      if (currentElem) currentElem.classList.remove('active');
      if (nextElem) nextElem.classList.add('active');
    }

    updateNavigationControls();
  }

  function goToSlide(slideNum) {
    if (slideNum === currentSlide) return;
    const dir = slideNum > currentSlide ? 1 : -1;
    const currentElem = document.getElementById(`mod7-slide-${currentSlide}`);
    const nextElem = document.getElementById(`mod7-slide-${slideNum}`);

    currentSlide = slideNum;

    if (window.AppAnimations) {
      window.AppAnimations.transitionSlide(currentElem, nextElem, dir > 0 ? 'next' : 'prev');
    } else {
      if (currentElem) currentElem.classList.remove('active');
      if (nextElem) nextElem.classList.add('active');
    }

    updateNavigationControls();
  }

  function updateNavigationControls() {
    const prevBtn = document.getElementById('mod7-prev-slide-btn');
    const nextBtn = document.getElementById('mod7-next-slide-btn');
    const indicator = document.getElementById('mod7-slide-indicator');

    if (prevBtn) prevBtn.disabled = currentSlide === 1;
    if (nextBtn) nextBtn.disabled = currentSlide === totalSlides;
    if (indicator) indicator.textContent = `Diapositiva ${currentSlide} de ${totalSlides}`;

    for (let i = 1; i <= totalSlides; i++) {
      const bullet = document.getElementById(`mod7-bullet-${i}`);
      if (bullet) {
        if (i === currentSlide) {
          bullet.className = 'w-3 h-3 rounded-full bg-cyan-600 ring-4 ring-cyan-100 transition-all';
        } else if (i < currentSlide) {
          bullet.className = 'w-2.5 h-2.5 rounded-full bg-cyan-400 cursor-pointer transition-all';
        } else {
          bullet.className = 'w-2.5 h-2.5 rounded-full bg-slate-300 hover:bg-slate-400 cursor-pointer transition-all';
        }
      }
    }
  }

  return {
    init,
    changeSlide,
    goToSlide
  };
})();

document.addEventListener('DOMContentLoaded', () => {
  if (window.AppModule7) window.AppModule7.init();
});
