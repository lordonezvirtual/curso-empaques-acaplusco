/**
 * Controlador Interactivo de Presentación y Talleres del Módulo 1
 * Plataforma IA en Impresión y Empaques
 */

window.AppModule1 = (function () {
  let currentSlide = 1;
  const totalSlides = 7;

  // Prompts predefinidos del Taller Práctico para la Industria de Empaques
  const promptTemplates = {
    cotizacion: {
      name: 'Asistente Comercial & Cotizador de Pre-prensa',
      prompt: `Actúa como un Ingeniero Comercial Senior de la Industria Flexográfica y Cartón Corrugado.
Generar una estructura formal de cotización y propuesta técnica para el siguiente cliente:
- Cliente: Alimentos NutriSalud S.A.
- Producto: Cajas plegadizas para barras de cereal (10,000 unidades).
- Material: Cartón Folding Kraft 300g con barniz brillante base agua.
- Impresión: Offset 4 tintas CMYK + Barniz de protección.

Por favor genera:
1. Resumen técnico de especificaciones de pre-prensa y sustrato.
2. Desglose de costos (Materia prima, impresión, troquelado, pegado).
3. Propuesta comercial persuasiva destacando tiempos de entrega y sostenibilidad.`
    },
    sostenibilidad: {
      name: 'Optimizador de Materiales y Empaques Sostenibles',
      prompt: `Actúa como Diseñador Estructural de Empaques Sostenibles.
Analiza la siguiente propuesta de empaque primario y sugiere alternativas de reducción de huella de carbono y costo:
- Empaque actual: Bandeja plástica termoformada PET con faja de cartón impreso 350g.
- Requerimiento: Reemplazar el 100% del plástico por monomaterial celulósico reciclable.

Proporciona:
1. Análisis de viabilidad técnica estructural.
2. Recomendación de sustitución de material y gramaje óptimo.
3. Prompt especializado para Midjourney/DALL-E 3 para renderizar el concepto del nuevo empaque eco-amigable.`
    }
  };

  function init() {
    setupEventListeners();
    updateSlideVisibility(false);
  }

  function setupEventListeners() {
    const prevBtn = document.getElementById('prev-slide-btn');
    const nextBtn = document.getElementById('next-slide-btn');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => changeSlide(-1));
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => changeSlide(1));
    }
  }

  function changeSlide(direction) {
    const targetSlide = currentSlide + direction;
    if (targetSlide < 1 || targetSlide > totalSlides) return;

    const currentElem = document.getElementById(`slide-${currentSlide}`);
    const nextElem = document.getElementById(`slide-${targetSlide}`);

    currentSlide = targetSlide;

    // Execute GSAP Slide Transition
    if (window.AppAnimations) {
      window.AppAnimations.transitionSlide(currentElem, nextElem, direction > 0 ? 'next' : 'prev');
    } else {
      if (currentElem) currentElem.classList.remove('active');
      if (nextElem) nextElem.classList.add('active');
    }

    updateNavigationControls();

    // Log tracking activity for slide view
    if (window.AppTracker) {
      window.AppTracker.logEvent('view_slide', currentSlide, {
        slideTitle: getSlideTitle(currentSlide)
      });
    }
  }

  function goToSlide(slideNum) {
    if (slideNum === currentSlide) return;
    const dir = slideNum > currentSlide ? 1 : -1;
    const currentElem = document.getElementById(`slide-${currentSlide}`);
    const nextElem = document.getElementById(`slide-${slideNum}`);

    currentSlide = slideNum;

    if (window.AppAnimations) {
      window.AppAnimations.transitionSlide(currentElem, nextElem, dir > 0 ? 'next' : 'prev');
    } else {
      if (currentElem) currentElem.classList.remove('active');
      if (nextElem) nextElem.classList.add('active');
    }

    updateNavigationControls();

    if (window.AppTracker) {
      window.AppTracker.logEvent('view_slide', currentSlide, {
        slideTitle: getSlideTitle(currentSlide)
      });
    }
  }

  function updateNavigationControls() {
    const prevBtn = document.getElementById('prev-slide-btn');
    const nextBtn = document.getElementById('next-slide-btn');
    const slideIndicator = document.getElementById('slide-counter-text');

    if (prevBtn) prevBtn.disabled = currentSlide === 1;
    if (nextBtn) {
      if (currentSlide === totalSlides) {
        nextBtn.innerHTML = 'Finalizar Módulo 1 <i class="fas fa-check-circle ml-2"></i>';
        nextBtn.classList.replace('btn-primary-gradient', 'btn-emerald-gradient');
      } else {
        nextBtn.innerHTML = 'Siguiente <i class="fas fa-arrow-right ml-2"></i>';
        nextBtn.classList.replace('btn-emerald-gradient', 'btn-primary-gradient');
      }
    }

    if (slideIndicator) {
      slideIndicator.textContent = `Diapositiva ${currentSlide} de ${totalSlides}`;
    }

    // Update timeline step highlights
    document.querySelectorAll('.timeline-step').forEach((step, idx) => {
      const stepNum = idx + 1;
      step.classList.remove('active', 'completed');
      if (stepNum === currentSlide) {
        step.classList.add('active');
      } else if (stepNum < currentSlide) {
        step.classList.add('completed');
      }
    });
  }

  function getSlideTitle(num) {
    const titles = {
      1: 'Objetivos & Relevancia de la IA en Packaging',
      2: 'IA Generativa vs IA Analítica en Manufactura',
      3: 'Casos Reales en Pre-prensa, Cotización y Troqueles',
      4: 'Metodología R-C-T-R-F de Ingeniería de Prompts',
      5: 'Taller Práctico 1: Asistente Comercial de Cotizaciones',
      6: 'Taller Práctico 2: Empaques Sostenibles y Materiales',
      7: 'Evaluación del Módulo 1 y Descarga de PDF'
    };
    return titles[num] || `Diapositiva ${num}`;
  }

  // Load Prompt Template into Interactive Workshop Console
  function loadPromptTemplate(key) {
    const template = promptTemplates[key];
    if (!template) return;

    const textarea = document.getElementById('workshop-prompt-input');
    if (textarea) {
      textarea.value = template.prompt;
    }
  }

  // Execute Simulated AI Prompt in Workshop Console
  function executePromptTest() {
    const textarea = document.getElementById('workshop-prompt-input');
    const outputConsole = document.getElementById('workshop-output-console');
    const runBtn = document.getElementById('run-prompt-btn');

    if (!textarea || !outputConsole) return;
    const promptText = textarea.value.trim();

    if (!promptText) {
      alert('Por favor escribe o selecciona un prompt antes de ejecutar.');
      return;
    }

    if (runBtn) {
      runBtn.disabled = true;
      runBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Procesando con IA Generativa...';
    }

    outputConsole.innerHTML = '<div class="text-cyan-400 font-mono text-sm animate-pulse"><i class="fas fa-microchip mr-2"></i>Conectando con modelo LLM especializado en la industria gráfica...</div>';

    setTimeout(() => {
      let simulatedResponse = '';

      if (promptText.includes('Cotización') || promptText.includes('Cotizador') || promptText.includes('Alimentos NutriSalud')) {
        simulatedResponse = `📄 **ESTRUCTURA DE COTIZACIÓN Y PROPUESTA TÉCNICA (IA GENERADA)**

1. **Especificaciones de Pre-prensa y Material**:
   • Producto: Caja Plegadiza para Barras de Cereal
   • Sustrato: Cartón Folding Kraft 300 g/m² (100% Reciclable FSC)
   • Formato de Impresión: Offset Pliego Completo 72x102 cm (8 pose/pliego)
   • Acabado: Barniz base agua brillante alto impacto de secado rápido IR.

2. **Desglose de Costos de Producción (10,000 Unidades)**:
   • Preparación de Planchas Offset (CGI/CTP): $120.00 USD
   • Sustrato Cartón Folding (1,250 Pliegos): $680.00 USD
   • Impresión Offset (CMYK + Barniz): $340.00 USD
   • Fabricación de Troquel + Troquelado: $210.00 USD
   • Pegado y Plegado Industrial: $150.00 USD
   --------------------------------------------------------
   • **Costo Total Estimado de Producción**: $1,500.00 USD
   • **Costo Unitario**: $0.15 USD / unidad.

3. **Propuesta Comercial Destacada**:
   "Estimados NutriSalud: Presentamos una solución de empaque sostenible con certificación FSC. Garantizamos resistencia mecánica para distribución en retail y entrega en 7 días hábiles tras aprobación de pruebas digitales de pre-prensa."`;
      } else {
        simulatedResponse = `🌿 **ANÁLISIS ESTRUCTURAL DE EMPAQUES SOSTENIBLES (IA GENERADA)**

1. **Evaluación de Viabilidad Técnica**:
   • La sustitución de la bandeja de PET termoformado por una estructura plegable de Cartón Microcorrugado Onda E (1.5mm) mantiene la rigidez apilatoria requerida (resistencia a compresión BCT > 180 kgf).

2. **Recomendación de Sustrato y Reducción de Costo**:
   • Reemplazar faja + bandeja por una sola pieza monomaterial autodesplegable en Cartón Kraft Reciclado 320g.
   • **Reducción de Huella de Carbono**: -42% en emisiones de CO2.
   • **Ahorro en Línea de Envasado**: Eliminación del proceso manual de enfajado.

3. **Prompt Sugerido para Renderizado Fotorrealista en Midjourney**:
   "/imagine prompt: Ultra-realistic eco-friendly cereal box packaging made of unbleached kraft paperboard, clean minimal design, natural botanical icons, studio lighting, isometric view, 8k resolution --ar 4:3 --v 6.0"`;
      }

      // Stream text using Anime.js typing engine
      if (window.AppAnimations) {
        window.AppAnimations.typeTextInTerminal(outputConsole, simulatedResponse.replace(/\n/g, '<br>'), () => {
          if (runBtn) {
            runBtn.disabled = false;
            runBtn.innerHTML = '<i class="fas fa-play mr-2"></i> Re-ejecutar Prompt en IA';
            window.AppAnimations.pulseButtonSuccess(runBtn);
          }
        });
      } else {
        outputConsole.innerHTML = simulatedResponse.replace(/\n/g, '<br>');
        if (runBtn) {
          runBtn.disabled = false;
          runBtn.innerHTML = '<i class="fas fa-play mr-2"></i> Re-ejecutar Prompt en IA';
        }
      }

      // Track workshop activity
      if (window.AppTracker) {
        window.AppTracker.logEvent('prompt_test', currentSlide, {
          promptSnippet: promptText.substring(0, 100),
          promptName: 'Prueba de Taller Práctico de Prompts'
        });
      }
    }, 1200);
  }

  function updateSlideVisibility(animate = true) {
    document.querySelectorAll('.slide').forEach((slide, idx) => {
      if (idx + 1 === currentSlide) {
        slide.classList.add('active');
      } else {
        slide.classList.remove('active');
      }
    });
    updateNavigationControls();
  }

  return {
    init,
    changeSlide,
    goToSlide,
    loadPromptTemplate,
    executePromptTest
  };
})();
