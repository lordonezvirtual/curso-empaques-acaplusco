/**
 * Controlador Interactivo del Módulo 3: IA para Planeación de Producción y Optimización de Procesos
 * Plataforma IA en Impresión y Empaques - ACAPLUSCO S.A.S.
 */

window.AppModule3 = (function () {
  let currentSlide = 1;
  const totalSlides = 7;

  // Prompts predefinidos del Taller Práctico para la Industria de Impresión y Empaques
  const promptTemplates = {
    secuenciacion: {
      name: 'Secuenciador Inteligente de Planta Gráfica',
      prompt: `Actúa como Director de Planta y Jefe de Programación de Producción Flexográfica y Offset.
Tengo las siguientes 5 órdenes de trabajo para programar en nuestra impresora principal de 6 colores:
1. OT-101: Caja Plegadiza (Barniz UV, Tinta Negra, Azul C, Amarillo M, Rojo M). Tiraje: 20,000.
2. OT-102: Etiqueta Autoadhesiva (Tintas Pasteles Pantone 286C, Barniz Agua). Tiraje: 5,000.
3. OT-103: Empaque Flexible Snacking (Transparente, Tintas Oscuras CMYK + Blanco Opaco). Tiraje: 50,000.
4. OT-104: Caja Plegadiza Cosmética (Negro denso + Estampado Oro + Barniz Mate). Tiraje: 12,000.
5. OT-105: Microcorrugado Industrial (Tintas Claras CMYK sin acabados). Tiraje: 8,000.

Generar:
1. Matriz de secuenciación óptima de lavados y cambios de tintero (de claro a oscuro o familias cromáticas) para minimizar tiempos de preparación (SMED).
2. Cronograma estimado de producción identificando horas de cambio de formato.
3. Plan de contingencia para reducir la merma de arranque en un 35%.`
    },
    smed: {
      name: 'Analista de Cuellos de Botella y Reducción de Tiempos Muertos (SMED)',
      prompt: `Actúa como Especialista Lean Manufacturing e Inteligencia Artificial en Imprentas.
En el área de Troquelado y Pegado de empaques plegadizos tenemos un tiempo de parada promedio de 75 minutos entre referencias por ajuste de matriz y regla de hendido.

Analizar este proceso y proporcionar:
1. Diagnóstico de actividades internas vs externas (Metodología SMED aplicada a troqueladoras automáticas).
2. Protocolo estandarizado asistido por sensores e IA para precargar datos de presión y registro.
3. Prompt de instrucción para entrenar al equipo de planta en el cambio rápido de troquel.`
    },
    innovacion: {
      name: 'Generador de Innovación Estructural y Eco-Empaques',
      prompt: `Actúa como Diseñador Estructural de Empaques e Innovación con IA.
Queremos rediseñar la línea de empaque para productos lácteos congelados reemplazando el bote plástico rígido por una solución ecológica en cartón corrugado resistente a la humedad.

Proporciona:
1. Concepto de estructura geométrica con autoensamblado sin adhesivos sintéticos.
2. Análisis de barreras de humedad sustentables (recubrimientos acuosos biodegradables).
3. Prompt detallado para Midjourney/DALL-E 3 para renderizar el mockup en 3D del empaque innovador.`
    }
  };

  function init() {
    setupEventListeners();
  }

  function setupEventListeners() {
    const prevBtn = document.getElementById('mod3-prev-slide-btn');
    const nextBtn = document.getElementById('mod3-next-slide-btn');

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

    const currentElem = document.getElementById(`mod3-slide-${currentSlide}`);
    const nextElem = document.getElementById(`mod3-slide-${targetSlide}`);

    currentSlide = targetSlide;

    if (window.AppAnimations) {
      window.AppAnimations.transitionSlide(currentElem, nextElem, direction > 0 ? 'next' : 'prev');
    } else {
      if (currentElem) currentElem.classList.remove('active');
      if (nextElem) nextElem.classList.add('active');
    }

    updateNavigationControls();

    if (window.AppTracker) {
      window.AppTracker.logEvent('view_slide', currentSlide, {
        moduleId: 3,
        slideTitle: getSlideTitle(currentSlide)
      });
    }
  }

  function goToSlide(slideNum) {
    if (slideNum === currentSlide) return;
    const dir = slideNum > currentSlide ? 1 : -1;
    const currentElem = document.getElementById(`mod3-slide-${currentSlide}`);
    const nextElem = document.getElementById(`mod3-slide-${slideNum}`);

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
        moduleId: 3,
        slideTitle: getSlideTitle(currentSlide)
      });
    }
  }

  function updateNavigationControls() {
    const prevBtn = document.getElementById('mod3-prev-slide-btn');
    const nextBtn = document.getElementById('mod3-next-slide-btn');
    const slideIndicator = document.getElementById('mod3-slide-counter-text');

    if (prevBtn) prevBtn.disabled = currentSlide === 1;
    if (nextBtn) {
      if (currentSlide === totalSlides) {
        nextBtn.innerHTML = 'Finalizar Módulo 3 <i class="fas fa-check-circle ml-2"></i>';
        nextBtn.classList.replace('btn-primary-gradient', 'btn-emerald-gradient');
      } else {
        nextBtn.innerHTML = 'Siguiente <i class="fas fa-arrow-right ml-2"></i>';
        nextBtn.classList.replace('btn-emerald-gradient', 'btn-primary-gradient');
      }
    }

    if (slideIndicator) {
      slideIndicator.textContent = `Diapositiva ${currentSlide} de ${totalSlides}`;
    }

    document.querySelectorAll('.mod3-timeline-step').forEach((step, idx) => {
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
      1: 'Objetivos del Módulo 3 y Planeación de Producción',
      2: 'Identificación de Cuellos de Botella y Metodología SMED',
      3: 'Algoritmos de IA para Secuenciación Óptima de Planta',
      4: 'Cuadro de Mando de Indicadores OEE Asistido por IA',
      5: 'Taller Práctico 1: Simulador y Calculadora de OEE y Planta',
      6: 'Taller Práctico 2: Consola de Prompts para Planeación e Innovación',
      7: 'Resumen del Módulo 3 y Descarga de Reporte PDF'
    };
    return titles[num] || `Diapositiva Módulo 3 - ${num}`;
  }

  // Interactive OEE & Production Scheduling Simulator for Workshop 1
  function calculateProductionOptimization() {
    const jobsCount = parseInt(document.getElementById('sim-jobs-count')?.value || '5');
    const colorStrategy = document.getElementById('sim-color-strategy')?.value || 'family';
    const shiftHours = parseFloat(document.getElementById('sim-shift-hours')?.value || '8');
    const speedMode = document.getElementById('sim-speed-mode')?.value || 'optimized';

    // Standard baseline setup per job: 45 min changeover
    const standardSetupMinPerJob = 45;
    const totalStandardSetupMin = jobsCount * standardSetupMinPerJob;

    // IA Optimized setup factor
    let optimizationFactor = 0.45; // 55% reduction if sequenced by chromatic family
    if (colorStrategy === 'random') optimizationFactor = 0.90;
    if (colorStrategy === 'substrate') optimizationFactor = 0.60;

    const totalOptimizedSetupMin = Math.round(totalStandardSetupMin * optimizationFactor);
    const savedSetupMin = totalStandardSetupMin - totalOptimizedSetupMin;

    // Speed & Production Units
    let baseUnitsPerHour = 6500;
    if (speedMode === 'high') baseUnitsPerHour = 8200;
    if (speedMode === 'conservative') baseUnitsPerHour = 5000;

    const availableProdMin = (shiftHours * 60) - totalOptimizedSetupMin;
    const totalProducedUnits = Math.round((availableProdMin / 60) * baseUnitsPerHour);

    // OEE Estimation
    const availabilityPct = Math.round((availableProdMin / (shiftHours * 60)) * 100);
    const performancePct = speedMode === 'high' ? 94 : (speedMode === 'optimized' ? 90 : 82);
    const qualityPct = 97; // Baseline high quality offset/flexo
    const oeeOverall = Math.round((availabilityPct * performancePct * qualityPct) / 10000);

    const resultElem = document.getElementById('mod3-sim-results');
    if (resultElem) {
      resultElem.innerHTML = `
        <div class="bg-slate-900 text-white p-5 rounded-xl space-y-4 border border-purple-500/30">
          <div class="flex items-center justify-between border-b border-slate-700 pb-3">
            <span class="text-xs font-bold uppercase tracking-wider text-purple-400">Resultados de Simulación de Planta (IA)</span>
            <span class="text-xs bg-purple-900/60 text-purple-300 px-2.5 py-1 rounded-full font-bold border border-purple-500/40">
              <i class="fas fa-check-circle mr-1"></i>Optimizado
            </span>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div class="bg-slate-800/80 p-3 rounded-lg border border-slate-700">
              <div class="text-xs text-slate-400">Tiempos Muertos Estándar</div>
              <div class="text-lg font-extrabold text-red-400 mt-1">${totalStandardSetupMin} min</div>
            </div>
            <div class="bg-slate-800/80 p-3 rounded-lg border border-slate-700">
              <div class="text-xs text-slate-400">Tiempos Muertos con IA</div>
              <div class="text-lg font-extrabold text-emerald-400 mt-1">${totalOptimizedSetupMin} min</div>
            </div>
            <div class="bg-slate-800/80 p-3 rounded-lg border border-slate-700">
              <div class="text-xs text-slate-400">Tiempo Ahorrado</div>
              <div class="text-lg font-extrabold text-amber-300 mt-1">+${savedSetupMin} min</div>
            </div>
            <div class="bg-slate-800/80 p-3 rounded-lg border border-slate-700">
              <div class="text-xs text-slate-400">Indicador OEE Global</div>
              <div class="text-xl font-extrabold text-purple-400 mt-1">${oeeOverall}%</div>
            </div>
          </div>

          <div class="bg-purple-950/40 border border-purple-500/30 rounded-lg p-3 text-xs text-purple-200 space-y-1">
            <div class="font-bold flex items-center"><i class="fas fa-chart-line text-purple-400 mr-2"></i>Impacto en Capacidad Productiva:</div>
            <p>Al aplicar secuenciación cromática inteligente, recuperas <strong>${(savedSetupMin / 60).toFixed(1)} horas productivas</strong> por turno. Esto representa un incremento de <strong>+${totalProducedUnits.toLocaleString('es-CO')} empaques impresos</strong> adicionales sin inversión en maquinaria.</p>
          </div>
        </div>
      `;
    }
  }

  // Load Prompt Template into Workshop Console
  function loadPromptTemplate(key) {
    const template = promptTemplates[key];
    if (!template) return;

    const textarea = document.getElementById('mod3-workshop-prompt-input');
    if (textarea) {
      textarea.value = template.prompt;
    }
  }

  // Execute Simulated AI Prompt in Workshop Console
  function executePromptTest() {
    const textarea = document.getElementById('mod3-workshop-prompt-input');
    const outputConsole = document.getElementById('mod3-workshop-output-console');
    const runBtn = document.getElementById('mod3-run-prompt-btn');

    if (!textarea || !outputConsole) return;
    const promptText = textarea.value.trim();

    if (!promptText) {
      alert('Por favor escribe o selecciona un prompt antes de ejecutar.');
      return;
    }

    if (runBtn) {
      runBtn.disabled = true;
      runBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Analizando línea productiva con IA...';
    }

    outputConsole.innerHTML = '<div class="text-purple-400 font-mono text-sm animate-pulse"><i class="fas fa-industry mr-2"></i>Ejecutando algoritmo de programación de planta y análisis Lean...</div>';

    setTimeout(() => {
      let simulatedResponse = '';

      if (promptText.includes('Secuenciador') || promptText.includes('OT-101') || promptText.includes('secuenciación')) {
        simulatedResponse = `📊 **PLAN DE SECUENCIACIÓN ÓPTIMA Y CAMBIOS DE TINTERO (IA EN PLANTA)**

1. **Orden de Ejecución Recomendada (Familia Cromática & Gramaje)**:
   • **Posición 1 → OT-102 (Etiqueta Autoadhesiva)**: Tintas Pasteles Claras. Arreglo inicial de tinteros.
   • **Posición 2 → OT-105 (Microcorrugado)**: Tintas Claras CMYK. Reutilización del 80% del lavado.
   • **Posición 3 → OT-101 (Caja Plegadiza)**: CMYK + Barniz UV. Ajuste de presión según gramaje.
   • **Posición 4 → OT-104 (Cosmética)**: Negro denso + Barniz Mate. Cambio a acabados oscuros.
   • **Posición 5 → OT-103 (Flexo Snacking)**: Tintas Oscuras + Blanco Opaco. Lavado profundo final de unidad flexo.

2. **Impacto Estimado en Tiempos de Cambio (SMED)**:
   • Tiempo acumulado sin IA: 225 minutos.
   • Tiempo acumulado con Secuenciación IA: 98 minutos.
   • **Ahorro de Tiempo Muerto:** 127 minutos (56.4% de reducción en lavados de tinta).

3. **Plan de Reducción de Merma de Arranque**:
   • Ajuste digital del registro de pre-prensa pre-calculado por la IA.
   • Reducción esperada de desperdicio: de 450 pliegos/arranque a 120 pliegos/arranque.`;
      } else if (promptText.includes('SMED') || promptText.includes('Troquelado') || promptText.includes('Cuellos de Botella')) {
        simulatedResponse = `⚙️ **DIAGNÓSTICO LEAN & PROTOCOLO SMED ASISTIDO POR IA**

1. **Clasificación de Tareas en Troquelado**:
   • **Tareas Externas (Realizar con máquina operando):** Verificación de plano técnico, pre-alistamiento de arreglo de hendidos, inspección de hule eyector y contramatriz.
   • **Tareas Internas (Realizar con máquina detenida):** Cambio de chasis de troquel, calibración de presión milimétrica.

2. **Estandarización y Digitalización**:
   • Precarga automática de parámetros de presión por tipo de cartón mediante código QR en la orden de trabajo.
   • **Reducción del Tiempo de Parada:** de 75 min a 28 min por cambio de referencia.`;
      } else {
        simulatedResponse = `💡 **CONCEPTO DE INNOVACIÓN Y DISEÑO ESTRUCTURAL DE EMPAQUE**

1. **Arquitectura Estructural**:
   • Diseño monomaterial en cartón corrugado tipo E con cierre geométrico por pestañas autoblocantes.
   • Eliminación completa de cintas adhesivas y plásticos de un solo uso.

2. **Barreras y Sostenibilidad**:
   • Aplicación de bio-barniz acuoso con propiedad hidro-repelente resistente a la condensación del congelador.
   • 100% Reciclable y Compostable industrialmente (Certificado FSC / PEFC).

3. **Prompt de Prototipado 3D Sugerido**:
   *“Photorealistic 3D render of an eco-friendly corrugated cardboard ice cream tub packaging, minimalist clean design, matte bio-coating finish, natural paper texture, studio lighting --ar 4:3 --v 6.0”*`;
      }

      outputConsole.innerHTML = `
        <div class="font-mono text-xs text-slate-200 whitespace-pre-wrap leading-relaxed animate__animated animate__fadeIn">
          ${simulatedResponse}
        </div>
      `;

      if (runBtn) {
        runBtn.disabled = false;
        runBtn.innerHTML = '<i class="fas fa-play mr-2"></i> Ejecutar Prueba de Prompt';
      }

      if (window.AppTracker) {
        window.AppTracker.logEvent('execute_prompt', currentSlide, {
          moduleId: 3,
          promptText: promptText.substring(0, 80)
        });
      }
    }, 1200);
  }

  return {
    init,
    goToSlide,
    changeSlide,
    calculateProductionOptimization,
    loadPromptTemplate,
    executePromptTest
  };
})();
