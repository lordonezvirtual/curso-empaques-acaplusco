/**
 * Controlador Interactivo del Módulo 2: IA para Costos y Cotizaciones
 * Plataforma IA en Impresión y Empaques
 */

window.AppModule2 = (function () {
  let currentSlide = 1;
  const totalSlides = 7;

  function init() {
    setupEventListeners();
  }

  function setupEventListeners() {
    const prevBtn = document.getElementById('mod2-prev-slide-btn');
    const nextBtn = document.getElementById('mod2-next-slide-btn');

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

    const currentElem = document.getElementById(`mod2-slide-${currentSlide}`);
    const nextElem = document.getElementById(`mod2-slide-${targetSlide}`);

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
        moduleId: 2,
        slideTitle: getSlideTitle(currentSlide)
      });
    }
  }

  function goToSlide(slideNum) {
    if (slideNum === currentSlide) return;
    const dir = slideNum > currentSlide ? 1 : -1;
    const currentElem = document.getElementById(`mod2-slide-${currentSlide}`);
    const nextElem = document.getElementById(`mod2-slide-${slideNum}`);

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
        moduleId: 2,
        slideTitle: getSlideTitle(currentSlide)
      });
    }
  }

  function updateNavigationControls() {
    const prevBtn = document.getElementById('mod2-prev-slide-btn');
    const nextBtn = document.getElementById('mod2-next-slide-btn');
    const slideIndicator = document.getElementById('mod2-slide-counter-text');

    if (prevBtn) prevBtn.disabled = currentSlide === 1;
    if (nextBtn) {
      if (currentSlide === totalSlides) {
        nextBtn.innerHTML = 'Finalizar Módulo 2 <i class="fas fa-check-circle ml-2"></i>';
        nextBtn.classList.replace('btn-primary-gradient', 'btn-emerald-gradient');
      } else {
        nextBtn.innerHTML = 'Siguiente <i class="fas fa-arrow-right ml-2"></i>';
        nextBtn.classList.replace('btn-emerald-gradient', 'btn-primary-gradient');
      }
    }

    if (slideIndicator) {
      slideIndicator.textContent = `Diapositiva ${currentSlide} de ${totalSlides}`;
    }

    document.querySelectorAll('.mod2-timeline-step').forEach((step, idx) => {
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
      1: 'Objetivos del Módulo 2 y Costeo Asistido',
      2: 'Variables de Costeo Industrial de Imprenta',
      3: 'Estructuración de Cotizaciones con IA',
      4: 'Algoritmo de Cálculo de Mermas y Pliegos',
      5: 'Taller Práctico 1: Calculadora y Cotizador Interactivo',
      6: 'Taller Práctico 2: Generación de Propuestas para Licitaciones',
      7: 'Resumen del Módulo 2 y Descarga de PDF'
    };
    return titles[num] || `Diapositiva Módulo 2 - ${num}`;
  }

  // Interactive Cost Calculator Engine for Workshop 1
  function calculateCosting() {
    const quantity = parseInt(document.getElementById('calc-quantity')?.value || '5000');
    const substrate = document.getElementById('calc-substrate')?.value || 'folding';
    const colors = document.getElementById('calc-colors')?.value || 'cmyk';
    const finish = document.getElementById('calc-finish')?.value || 'barniz';

    // Base prices per unit
    let substratePrice = 0.08;
    if (substrate === 'kraft') substratePrice = 0.06;
    if (substrate === 'corrugado') substratePrice = 0.14;

    let printPrice = 0.04;
    if (colors === '5colores') printPrice = 0.055;
    if (colors === 'pantone') printPrice = 0.07;

    let finishPrice = 0.02;
    if (finish === 'polipropileno') finishPrice = 0.04;
    if (finish === 'estampado') finishPrice = 0.06;

    const setupCost = 150; // Fix CTP setup & die-cut tooling cost
    const unitProdCost = substratePrice + printPrice + finishPrice;
    const totalProdCost = (unitProdCost * quantity) + setupCost;
    const marginPct = 0.35; // 35% margin
    const totalPrice = totalProdCost / (1 - marginPct);
    const unitPrice = totalPrice / quantity;

    const resultElem = document.getElementById('calc-results');
    if (resultElem) {
      resultElem.innerHTML = `
        <div class="space-y-3">
          <div class="flex justify-between items-center border-b border-slate-200 pb-2">
            <span class="text-xs text-slate-600 font-bold">Unidades a Producir:</span>
            <span class="text-xs font-bold text-slate-900">${quantity.toLocaleString()} unidades</span>
          </div>
          <div class="flex justify-between items-center border-b border-slate-200 pb-2">
            <span class="text-xs text-slate-600 font-bold">Costo Fijo Montaje / Planchas CTP:</span>
            <span class="text-xs font-bold text-slate-900">$${setupCost.toFixed(2)} USD</span>
          </div>
          <div class="flex justify-between items-center border-b border-slate-200 pb-2">
            <span class="text-xs text-slate-600 font-bold">Costo Unitario de Producción:</span>
            <span class="text-xs font-bold text-slate-900">$${unitProdCost.toFixed(3)} USD</span>
          </div>
          <div class="flex justify-between items-center border-b border-slate-200 pb-2">
            <span class="text-xs text-slate-600 font-bold">Margen Comercial Sugerido (35%):</span>
            <span class="text-xs font-bold text-emerald-600">+$${(totalPrice - totalProdCost).toFixed(2)} USD</span>
          </div>
          <div class="bg-cyan-50 p-3.5 rounded-xl border border-cyan-300 flex justify-between items-center">
            <div>
              <p class="text-[11px] font-bold text-cyan-800 uppercase">Precio Total al Cliente</p>
              <p class="text-xl font-black text-cyan-700">$${totalPrice.toFixed(2)} USD</p>
            </div>
            <div class="text-right">
              <p class="text-[11px] font-bold text-cyan-800 uppercase">Precio Unitario</p>
              <p class="text-lg font-bold text-slate-900">$${unitPrice.toFixed(3)} / ud</p>
            </div>
          </div>
        </div>
      `;
    }

    // Log Activity Event
    if (window.AppTracker) {
      window.AppTracker.logEvent('prompt_test', 5, {
        moduleId: 2,
        promptName: 'Cálculo Interactivo de Estructura de Costos de Cotización',
        quantity,
        unitPrice: unitPrice.toFixed(3)
      });
    }
  }

  // Execute Simulated AI Prompt in Module 2 Workshop Console
  function executeMod2Prompt() {
    const promptText = document.getElementById('mod2-workshop-prompt-input')?.value.trim();
    const outputConsole = document.getElementById('mod2-workshop-output-console');
    const runBtn = document.getElementById('mod2-run-prompt-btn');

    if (!outputConsole) return;

    if (runBtn) {
      runBtn.disabled = true;
      runBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Generando Cotización Ejecutiva...';
    }

    outputConsole.innerHTML = '<div class="text-cyan-400 font-mono text-sm animate-pulse"><i class="fas fa-calculator mr-2"></i>Procesando variables de sustrato, horas máquina y propuesta valor comercial...</div>';

    setTimeout(() => {
      const simulatedResponse = `📊 **COTIZACIÓN COMERCIAL AUTOMATIZADA Y PROPUESTA TÉCNICA (MODULO 2 - IA)**

**Atención:** Departamento de Compras & Packaging
**Referencia:** Cotización #COT-2026-884
**Empaque:** Caja Plegadiza Autoarmable para Cosmética Orgánica

1. **RESUMEN DE ESPECIFICACIONES TÉCNICAS**:
   • Cantidad: 15,000 Unidades
   • Sustrato: Cartón Plegadiza Caliper 14 (300 gr/m²) Reverso Blanco FSC
   • Impresión: Offset 5 Tintas (CMYK + 1 Color Especial Pantone)
   • Acabados: Barniz Mate Base Agua + Polipropileno Mate + Estampado al Calor Dorado.
   • Troquelado: Troquel de Alta Precisión con hendidos reforzados para máquina automática.

2. **MATRIZ DESGLOSADA DE COSTOS & VALOR**:
   ----------------------------------------------------------------------
   Concepto                          | Importe Parcial (USD)
   ----------------------------------------------------------------------
   1. Sustrato Plegadiza (1,875 pliegos) | $1,125.00
   2. Preparación CTP & Planchas (5 u.) | $ 250.00
   3. Hora Máquina Impresión Offset     | $ 480.00
   4. Barniz & Laminado PP Mate         | $ 360.00
   5. Fabricación de Troquel & Corte    | $ 310.00
   ----------------------------------------------------------------------
   • **VALOR TOTAL OFERTA TÉCNICA**: $2,525.00 USD
   • **PRECIO UNITARIO FINAL**: $0.168 USD / unidad.

3. **PROPUESTA DE VALOR PERSUASIVA**:
   "Garantizamos entrega en 8 días hábiles con inspección de tono controlado Delta E < 1.5. Incluimos certificación de cadena de custodia FSC para cumplimiento de normas de sostenibilidad corporativa."`;

      if (window.AppAnimations) {
        window.AppAnimations.typeTextInTerminal(outputConsole, simulatedResponse.replace(/\n/g, '<br>'), () => {
          if (runBtn) {
            runBtn.disabled = false;
            runBtn.innerHTML = '<i class="fas fa-play mr-2"></i> Generar Cotización con IA';
            window.AppAnimations.pulseButtonSuccess(runBtn);
          }
        });
      } else {
        outputConsole.innerHTML = simulatedResponse.replace(/\n/g, '<br>');
        if (runBtn) {
          runBtn.disabled = false;
          runBtn.innerHTML = '<i class="fas fa-play mr-2"></i> Generar Cotización con IA';
        }
      }

      if (window.AppTracker) {
        window.AppTracker.logEvent('prompt_test', 6, {
          moduleId: 2,
          promptName: 'Generación de Propuesta Comercial y Cotización Automatizada'
        });
      }
    }, 1200);
  }

  return {
    init,
    changeSlide,
    goToSlide,
    calculateCosting,
    executeMod2Prompt
  };
})();
