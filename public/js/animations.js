/**
 * Motor de Animaciones (GSAP, Anime.js, Animate.css)
 * Plataforma IA en Impresión y Empaques
 */

window.AppAnimations = (function () {
  
  // 1. Inicializar animaciones de la Landing Page con GSAP
  function initHeroAnimations() {
    if (typeof gsap === 'undefined') return;

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from('#hero-badge', { opacity: 0, y: -20, duration: 0.8 })
      .from('#hero-title', { opacity: 0, y: 30, duration: 1 }, '-=0.4')
      .from('#hero-subtitle', { opacity: 0, y: 20, duration: 0.8 }, '-=0.6')
      .from('#hero-cta', { opacity: 0, scale: 0.9, duration: 0.6 }, '-=0.4')
      .from('.hero-feature-card', { opacity: 0, y: 40, stagger: 0.15, duration: 0.8 }, '-=0.3');

    // Animación continua de tarjetas 3D flotantes
    gsap.to('.floating-card', {
      y: 12,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      stagger: 0.5
    });
  }

  // 2. Transición animada entre diapositivas del Módulo 1 usando GSAP
  function transitionSlide(currentSlideElem, nextSlideElem, direction = 'next') {
    return new Promise((resolve) => {
      if (typeof gsap === 'undefined' || !currentSlideElem || !nextSlideElem) {
        if (currentSlideElem) currentSlideElem.classList.remove('active');
        if (nextSlideElem) nextSlideElem.classList.add('active');
        return resolve();
      }

      const xOffset = direction === 'next' ? 60 : -60;
      const xOffsetNext = direction === 'next' ? -60 : 60;

      // Exit current slide
      gsap.to(currentSlideElem, {
        opacity: 0,
        x: -xOffset,
        duration: 0.35,
        ease: 'power2.in',
        onComplete: () => {
          currentSlideElem.classList.remove('active');
          
          // Prepare next slide
          nextSlideElem.classList.add('active');
          gsap.fromTo(nextSlideElem,
            { opacity: 0, x: xOffsetNext },
            {
              opacity: 1,
              x: 0,
              duration: 0.45,
              ease: 'power3.out',
              onComplete: resolve
            }
          );

          // Animate inner elements of next slide sequentially
          const animatableChilds = nextSlideElem.querySelectorAll('.animate-child');
          if (animatableChilds.length > 0) {
            gsap.fromTo(animatableChilds,
              { opacity: 0, y: 20 },
              { opacity: 1, y: 0, stagger: 0.1, duration: 0.4, ease: 'power2.out' }
            );
          }
        }
      });
    });
  }

  // 3. Efecto tipo consola/máquina de escribir con Anime.js para el taller de prompts
  function typeTextInTerminal(targetElem, fullText, callback) {
    if (!targetElem) return;
    targetElem.innerHTML = '';
    
    if (typeof anime === 'undefined') {
      targetElem.innerHTML = fullText;
      if (callback) callback();
      return;
    }

    let currentLength = 0;
    const textObject = { count: 0 };

    anime({
      targets: textObject,
      count: fullText.length,
      duration: Math.min(2500, fullText.length * 15),
      easing: 'linear',
      update: function () {
        const index = Math.floor(textObject.count);
        if (index !== currentLength) {
          currentLength = index;
          targetElem.innerHTML = fullText.substring(0, currentLength) + '<span class="animate-pulse font-bold text-cyan-400">|</span>';
        }
      },
      complete: function () {
        targetElem.innerHTML = fullText;
        if (callback) callback();
      }
    });
  }

  // 4. Micro-interacción de éxito en botones con Anime.js
  function pulseButtonSuccess(buttonElem) {
    if (typeof anime === 'undefined' || !buttonElem) return;

    anime({
      targets: buttonElem,
      scale: [1, 1.08, 1],
      duration: 400,
      easing: 'easeInOutQuad'
    });
  }

  // 5. Revelado 3D de tarjetas comparativas (IA Generativa vs Analítica)
  function animateCardsReveal(cardsSelector) {
    if (typeof gsap === 'undefined') return;

    gsap.fromTo(cardsSelector,
      { opacity: 0, rotationY: 15, scale: 0.95 },
      { opacity: 1, rotationY: 0, scale: 1, stagger: 0.15, duration: 0.6, ease: 'back.out(1.4)' }
    );
  }

  return {
    initHeroAnimations,
    transitionSlide,
    typeTextInTerminal,
    pulseButtonSuccess,
    animateCardsReveal
  };
})();
