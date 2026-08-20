/**
 * Controlador Interactivo del Módulo 5: IA para Calidad y Mejora Continua
 * Plataforma IA en Impresión y Empaques - ACAPLUSCO S.A.S.
 */

window.AppModule5 = (function () {
  let currentSlide = 1;
  const totalSlides = 7;

  // Prompts predefinidos del Taller Práctico de Calidad e Inspección
  const promptTemplates = {
    defectologia: {
      name: 'Diagnóstico de Defectología Gráfica & Empaques',
      prompt: `Actúa como Director de Control de Calidad e Inspección Industrial en Impresión y Empaques.
Tengo el siguiente reporte de falla recurrente en la línea de producción:
- Proceso: Impresión Flexográfica a 6 tintas sobre polipropileno biorientado (BOPP) transparente.
- Síntoma: Desprendimiento de tinta negra al pasar la cinta de prueba (Cinta ASTM D3359 / Cross-hatch tape test) y halo blanco alrededor del texto en positivo.
- Tiraje afectado: 40,000 metros.

Por favor generar:
1. Diagnóstico técnico de causas raíz (tensión superficial dyne del sustrato, curado UV/tratamiento corona o presión de rasqueta anilox).
2. Protocolo de verificación inmediata en pie de máquina.
3. Acciones correctivas y preventivas para el próximo arranque.`
    },
    causaRaiz: {
      name: 'Análisis Causa-Raíz (5 Porqués & Ishikawa)',
      prompt: `Actúa como Especialista en Mejora Continua Six Sigma y Lean Packaging.
Ocurrió una reclamación de cliente por cajas plegadizas con "Falla de hendido y fractura de fibra en la arista principal al momento del armado automático".

Generar:
1. Análisis de los 5 Porqués estructurado paso a paso.
2. Diagrama de Ishikawa (Las 6M: Maquinaria, Materiales, Método, Mano de Obra, Medio Ambiente, Medición).
3. Matriz de severidad, ocurrencia y detección (NPR / AMEF de Calidad).`
    },
    capaKpi: {
      name: 'Generador de Informe CAPA e Indicadores OEE / Delta E',
      prompt: `Actúa como Gerente de Calidad e Integridad de Producto.
Redacta un Informe Oficial de Acción Correctiva y Preventiva (CAPA - No Conformidad NC-2026-085):
- Problema: Desviación cromática Delta E > 3.5 en la tinta corporativa Pantone 286C durante un tiraje offset de 50,000 etiquetas autoadhesivas.
- Impacto: Rechazo de 8,000 etiquetas por parte del cliente alimentario.

Generar:
1. Resumen ejecutivo de la No Conformidad.
2. Plan de Acción Correctiva Inmediata y Acción Preventiva de Largo Plazo.
3. Definición de KPIs de seguimiento (OEE de línea, PPM defectuosos, Tol Delta E ≤ 1.5 en espectrofotómetro) y plan de control PDCA.`
    }
  };

  function init() {
    setupEventListeners();
  }

  function setupEventListeners() {
    const prevBtn = document.getElementById('mod5-prev-slide-btn');
    const nextBtn = document.getElementById('mod5-next-slide-btn');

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

    const currentElem = document.getElementById(`mod5-slide-${currentSlide}`);
    const nextElem = document.getElementById(`mod5-slide-${targetSlide}`);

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
        moduleId: 5,
        slideTitle: getSlideTitle(currentSlide)
      });
    }
  }

  function goToSlide(slideNum) {
    if (slideNum === currentSlide) return;
    const dir = slideNum > currentSlide ? 1 : -1;
    const currentElem = document.getElementById(`mod5-slide-${currentSlide}`);
    const nextElem = document.getElementById(`mod5-slide-${slideNum}`);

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
        moduleId: 5,
        slideTitle: getSlideTitle(currentSlide)
      });
    }
  }

  function updateNavigationControls() {
    const prevBtn = document.getElementById('mod5-prev-slide-btn');
    const nextBtn = document.getElementById('mod5-next-slide-btn');
    const slideIndicator = document.getElementById('mod5-slide-counter-text');

    if (prevBtn) prevBtn.disabled = currentSlide === 1;
    if (nextBtn) {
      if (currentSlide === totalSlides) {
        nextBtn.innerHTML = 'Finalizar Módulo 5 <i class="fas fa-check-circle ml-2"></i>';
        nextBtn.classList.replace('btn-primary-gradient', 'btn-emerald-gradient');
      } else {
        nextBtn.innerHTML = 'Siguiente <i class="fas fa-arrow-right ml-2"></i>';
        nextBtn.classList.replace('btn-emerald-gradient', 'btn-primary-gradient');
      }
    }

    if (slideIndicator) {
      slideIndicator.textContent = `Diapositiva ${currentSlide} de ${totalSlides}`;
    }

    document.querySelectorAll('.mod5-timeline-step').forEach((step, idx) => {
      const stepNum = idx + 1;
      step.classList.remove('active', 'completed');
      if (stepNum === currentSlide) {
        step.classList.add('active');
      } else if (stepNum < currentSlide) {
        step.classList.add('completed');
      }
    });
  }

  function getSlideTitle(slideNum) {
    const titles = {
      1: 'Introducción a IA en Control de Calidad',
      2: 'Defectología Industrial en Impresión y Empaques',
      3: 'Análisis Causa-Raíz (RCA) con 5 Porqués e Ishikawa',
      4: 'Indicadores OEE, Delta E y Mejora Continua PDCA',
      5: 'Taller 1: Diagnóstico de Defectología con IA',
      6: 'Taller 2: Generador de Informes CAPA y Planes de Acción',
      7: 'Cierre del Módulo 5 y Descarga de Certificado PDF'
    };
    return titles[slideNum] || `Diapositiva ${slideNum}`;
  }

  function loadPromptTemplate(key) {
    const template = promptTemplates[key];
    if (!template) return;

    const input = document.getElementById('mod5-workshop-prompt-input');
    if (input) {
      input.value = template.prompt;
      if (window.AppAnimations) window.AppAnimations.pulseHighlight(input);
    }
  }

  async function executeMod5Prompt() {
    const input = document.getElementById('mod5-workshop-prompt-input');
    const consoleElem = document.getElementById('mod5-workshop-output-console');
    const runBtn = document.getElementById('mod5-run-prompt-btn');

    if (!input || !consoleElem) return;

    const promptText = input.value.trim();
    if (!promptText) {
      alert('Por favor escribe un prompt de calidad o selecciona uno predefinido.');
      return;
    }

    if (runBtn) {
      runBtn.disabled = true;
      runBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Analizando Defectología & Generando CAPA...';
    }

    consoleElem.innerHTML = `
      <div class="space-y-2 text-cyan-400 font-mono">
        <p class="animate-pulse">> Conectando con Modelo de IA Industrial de Calidad...</p>
        <p class="animate-pulse">> Evaluando variables de proceso: Espectrofotometría Delta E, Tensión Corona y hendidos...</p>
        <p class="animate-pulse">> Estructurando Informe Causa-Raíz y Plan de Acción CAPA...</p>
      </div>
    `;

    setTimeout(() => {
      let simulatedResponse = `
<div class="space-y-3 text-slate-100 font-sans text-xs">
  <div class="bg-slate-800/90 p-3.5 rounded-lg border border-purple-500/40 space-y-2">
    <div class="flex items-center justify-between border-b border-slate-700 pb-2">
      <span class="font-bold text-purple-300 uppercase tracking-wider text-[11px]"><i class="fas fa-microscope mr-1.5 text-purple-400"></i>INFORME TÉCNICO DE CALIDAD & CAUSA-RAÍZ (AI DIAGNOSTIC)</span>
      <span class="bg-purple-900/80 text-purple-200 px-2 py-0.5 rounded text-[10px] font-mono">ESTADO: ACCIÓN CORRECTIVA</span>
    </div>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-2 text-[11px]">
      <div><strong>Planta / Proceso:</strong> Flexografía & Offset Packaging</div>
      <div><strong>Variable Crítica:</strong> Tensión de Adherencia / Variación Delta E</div>
      <div><strong>Severidad Impacto:</strong> Alta (Rechazo de Lote)</div>
      <div><strong>Tolerancia Objetivo:</strong> Delta E ≤ 1.5 / Adherencia 100%</div>
    </div>
  </div>

  <div class="bg-slate-800/80 p-3 rounded-lg border border-slate-700 space-y-1.5">
    <h5 class="font-bold text-cyan-300 text-xs flex items-center"><i class="fas fa-sitemap mr-1.5"></i>1. DIAGNÓSTICO DE CAUSAS RAÍZ (5 PORQUÉS)</h5>
    <ol class="list-decimal list-inside space-y-1 text-slate-300 text-[11px]">
      <li><strong>¿Por qué falló el lote?</strong> Por desprendimiento de tinta en prueba de cinta ASTM D3359.</li>
      <li><strong>¿Por qué no adhirió la tinta?</strong> La tensión superficial del polipropileno estuvo por debajo de 38 dynes/cm.</li>
      <li><strong>¿Por qué bajó la tensión dyne?</strong> El electrodo del tratamiento corona de la impresora presentó acumulación de polvo de talco/polímero.</li>
      <li><strong>¿Por qué había acumulación?</strong> No se realizó la limpieza preventiva en el cambio de turno.</li>
      <li><strong>¿Por qué se omitió?</strong> Faltaba la lista de chequeo digital integrada en la estación de arranque.</li>
    </ol>
  </div>

  <div class="bg-slate-800/80 p-3 rounded-lg border border-slate-700 space-y-1.5">
    <h5 class="font-bold text-emerald-300 text-xs flex items-center"><i class="fas fa-clipboard-check mr-1.5"></i>2. PLAN DE ACCIÓN CORRECTIVA & PREVENTIVA (CAPA)</h5>
    <table class="w-full text-left text-[10px] text-slate-200 border-collapse">
      <thead>
        <tr class="bg-slate-900 text-cyan-300">
          <th class="p-1.5 border border-slate-700">Acción</th>
          <th class="p-1.5 border border-slate-700">Responsable</th>
          <th class="p-1.5 border border-slate-700">Plazo</th>
          <th class="p-1.5 border border-slate-700">Verificación</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="p-1.5 border border-slate-700">Limpieza de electrodo corona y calibración a 42 dynes</td>
          <td class="p-1.5 border border-slate-700">Jefe de Mantenimiento</td>
          <td class="p-1.5 border border-slate-700">Inmediato (2h)</td>
          <td class="p-1.5 border border-slate-700">Lápiz de tensión dyne</td>
        </tr>
        <tr class="bg-slate-850">
          <td class="p-1.5 border border-slate-700">Digitalización de Checklist de Arranque con IA</td>
          <td class="p-1.5 border border-slate-700">Ingeniero de Calidad</td>
          <td class="p-1.5 border border-slate-700">24 Horas</td>
          <td class="p-1.5 border border-slate-700">Registro en Plataforma</td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="bg-emerald-950/60 p-2.5 rounded border border-emerald-500/40 text-[11px] text-emerald-200 flex justify-between items-center">
    <span><i class="fas fa-chart-line mr-1.5"></i><strong>Meta de Indicador:</strong> OEE de Impresión > 85% | Reclamaciones Delta E < 0.2%</span>
    <span class="bg-emerald-800 text-white text-[9px] px-2 py-0.5 rounded font-bold uppercase">Verificado</span>
  </div>
</div>
      `;

      consoleElem.innerHTML = simulatedResponse;

      if (runBtn) {
        runBtn.disabled = false;
        runBtn.innerHTML = '<i class="fas fa-play mr-2"></i>Ejecutar Prompt en Consola de IA';
      }

      if (window.AppTracker) {
        window.AppTracker.logEvent('prompt_test', currentSlide, {
          moduleId: 5,
          promptSnippet: promptText.substring(0, 80)
        });
      }
    }, 1200);
  }

  return {
    init,
    goToSlide,
    changeSlide,
    loadPromptTemplate,
    executeMod5Prompt
  };
})();
