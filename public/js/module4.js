/**
 * Controlador Interactivo del Módulo 4: IA para Compras, Inventarios y Control de Materiales
 * Plataforma IA en Impresión y Empaques - ACAPLUSCO S.A.S.
 */

window.AppModule4 = (function () {
  let currentSlide = 1;
  const totalSlides = 7;

  // Prompts predefinidos del Taller Práctico de Compras, Inventarios y Mermas
  const promptTemplates = {
    pronostico_papel: {
      name: 'Pronóstico de Consumo de Papel y Stock de Seguridad (ROP)',
      prompt: `Actúa como Director de Compras y Cadena de Suministro experto en la industria del empaque y la impresión offset/digital.

Tengo los siguientes datos de consumo de papel Propalcote de 150g en los últimos 6 meses para la línea de etiquetas y plegadizas:
- Enero: 4,500 kg (22 órdenes procesadas)
- Febrero: 3,800 kg (19 órdenes procesadas)
- Marzo: 5,200 kg (26 órdenes procesadas)
- Abril: 4,100 kg (20 órdenes procesadas)
- Mayo: 4,900 kg (24 órdenes procesadas)
- Junio: 5,600 kg (28 órdenes procesadas)

Se aproxima la temporada alta (Julio a Septiembre) donde históricamente la demanda sube un 18%.
El tiempo de entrega del proveedor actual es de 12 días calendario.

Por favor realiza:
1. Cálculo de la tasa de consumo promedio mensual y por orden de trabajo.
2. Estimación de la demanda requerida para el próximo trimestre (Julio - Septiembre).
3. Sugiere el Stock de Seguridad óptimo (en kg y resmas) y el Punto de Reorden (ROP).
4. Genera una lista de verificación para negociar un descuento por volumen con el proveedor.`
    },
    homologacion_proveedores: {
      name: 'Matriz Multicriterio y Homologación de Fichas Técnicas de Sustratos',
      prompt: `Actúa como Ingeniero de Materiales de Empaque y Especialista en Compras Industriales.

Voy a proporcionarte los datos de 3 propuestas de proveedores de Cartón Sulfatado 300g para cajas Plegadizas Farmacéuticas:

Proveedor A: Cartón C1S Importado - USD $1,450/ton - Resistencia Mullen: 8.5 kg/cm2 - Blancura TAPPI: 90% - Tiempo entrega: 15 días.
Proveedor B: Cartón C1S Nacional - USD $1,380/ton - Resistencia Mullen: 7.8 kg/cm2 - Blancura TAPPI: 86% - Tiempo entrega: 3 días.
Proveedor C: Cartón Reciclado Blancura Superior - USD $1,290/ton - Resistencia Mullen: 7.2 kg/cm2 - Blancura TAPPI: 84% - Tiempo entrega: 5 días.

Genera:
1. Una tabla comparativa en formato Markdown ponderando: Precio (30%), Desempeño Mecánico (30%), Blancura/Estética (20%) y Tiempo de Entrega (20%).
2. Una recomendación técnica argumentada para empaques de medicamentos (que requieren alta rigidez para líneas de encartonado automático).
3. Redacta una plantilla de correo profesional solicitando al Proveedor B la mejora de su precio para igualar al Proveedor C manteniendo sus 3 días de entrega.`
    },
    control_mermas: {
      name: 'Análisis Causa-Raíz y Reducción de Mermas de Arranque en Imprenta',
      prompt: `Actúa como Jefe de Control de Calidad y Producción en una imprenta offset comercial.

A continuación te presento los registros de merma de la máquina Heidelberg Speedmaster durante el último mes (120 órdenes):
- Merma total registrada: 14,500 pliegos impresos.
- Principales anotaciones de los operarios:
  * "Repinte por secado lento en cartón 350g" (32% de los pliegos perdidos)
  * "Falta de registro en mordida por desgaste de pinzas" (25%)
  * "Variación de tono por mal equilibrio agua-tinta" (21%)
  * "Falla de archivo enviado por el cliente (sangrados incorrectos)" (12%)
  * "Otros / Pruebas de color" (10%)

Genera:
1. Un Análisis de Causa Raíz usando la metodología de los 5 Porqués para la causa principal (repinte).
2. Propón 3 acciones preventivas concretas (ajuste en tintas, aditivos de secado o barniz).
3. Redacta un procedimiento operativo estándar (SOP) resumido en 5 pasos para que el prensista reduzca la merma de arrancar de 300 a 150 pliegos por tiraje.`
    }
  };

  function init() {
    setupEventListeners();
  }

  function setupEventListeners() {
    const prevBtn = document.getElementById('mod4-prev-slide-btn');
    const nextBtn = document.getElementById('mod4-next-slide-btn');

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

    const currentElem = document.getElementById(`mod4-slide-${currentSlide}`);
    const nextElem = document.getElementById(`mod4-slide-${targetSlide}`);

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
        moduleId: 4,
        slideTitle: getSlideTitle(currentSlide)
      });
    }
  }

  function goToSlide(slideNum) {
    if (slideNum === currentSlide) return;
    const dir = slideNum > currentSlide ? 1 : -1;
    const currentElem = document.getElementById(`mod4-slide-${currentSlide}`);
    const nextElem = document.getElementById(`mod4-slide-${slideNum}`);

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
        moduleId: 4,
        slideTitle: getSlideTitle(currentSlide)
      });
    }
  }

  function updateNavigationControls() {
    const prevBtn = document.getElementById('mod4-prev-slide-btn');
    const nextBtn = document.getElementById('mod4-next-slide-btn');
    const slideIndicator = document.getElementById('mod4-slide-counter-text');

    if (prevBtn) prevBtn.disabled = currentSlide === 1;
    if (nextBtn) {
      if (currentSlide === totalSlides) {
        nextBtn.innerHTML = 'Finalizar Módulo 4 <i class="fas fa-check-circle ml-2"></i>';
        nextBtn.classList.replace('btn-primary-gradient', 'btn-emerald-gradient');
      } else {
        nextBtn.innerHTML = 'Siguiente <i class="fas fa-arrow-right ml-2"></i>';
        nextBtn.classList.replace('btn-emerald-gradient', 'btn-primary-gradient');
      }
    }

    if (slideIndicator) {
      slideIndicator.textContent = `Diapositiva ${currentSlide} de ${totalSlides}`;
    }

    document.querySelectorAll('.mod4-timeline-step').forEach((step, idx) => {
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
      1: 'Objetivos del Módulo 4: Compras, Inventarios y Materiales',
      2: 'Pronósticos de Consumo e Inventario de Seguridad con IA',
      3: 'Matriz de Homologación de Proveedores y Fichas Técnicas',
      4: 'Control de Merma y Reducción de Desperdicios con IA',
      5: 'Taller Práctico 1: Calculadora de Reposición de Inventario y ROP',
      6: 'Taller Práctico 2: Consola de Prompts de Compras y Mermas',
      7: 'Resumen del Módulo 4 y Descarga del Informe PDF'
    };
    return titles[num] || `Diapositiva Módulo 4 - ${num}`;
  }

  // Interactive Inventory & ROP Simulator for Workshop 1
  function calculateInventoryOptimization() {
    const monthlyDemandKg = parseFloat(document.getElementById('inv-monthly-demand')?.value || '4800');
    const leadTimeDays = parseInt(document.getElementById('inv-lead-time')?.value || '12');
    const safetyStockPct = parseFloat(document.getElementById('inv-safety-pct')?.value || '15') / 100;
    const pricePerKg = parseFloat(document.getElementById('inv-price-kg')?.value || '1.45');

    // Daily consumption assuming 24 working days per month
    const dailyDemandKg = monthlyDemandKg / 24;

    // Lead Time Consumption
    const leadTimeDemandKg = dailyDemandKg * leadTimeDays;

    // Safety Stock Kg
    const safetyStockKg = Math.round(leadTimeDemandKg * safetyStockPct);

    // Reorder Point (ROP) = Lead Time Demand + Safety Stock
    const reorderPointKg = Math.round(leadTimeDemandKg + safetyStockKg);

    // Resmas equivalentes (aprox. 50 kg por resma pliego de Propalcote 150g 70x100 cm)
    const safetyStockResmas = Math.round(safetyStockKg / 50);
    const reorderPointResmas = Math.round(reorderPointKg / 50);

    // Savings estimation by avoiding stockout or overstock penalty (average 8% savings)
    const monthlyMaterialInvestment = monthlyDemandKg * pricePerKg;
    const estimatedSavingsUSD = Math.round(monthlyMaterialInvestment * 0.082);

    const resultElem = document.getElementById('mod4-inv-results');
    if (resultElem) {
      resultElem.innerHTML = `
        <div class="bg-slate-900 text-white p-5 rounded-xl space-y-4 border border-amber-500/30">
          <div class="flex items-center justify-between border-b border-slate-700 pb-3">
            <span class="text-xs font-bold uppercase tracking-wider text-amber-400">Indicadores de Inventario e Insumos (IA)</span>
            <span class="text-xs bg-amber-950 text-amber-300 px-2.5 py-1 rounded-full font-bold border border-amber-500/40">
              <i class="fas fa-boxes mr-1"></i>Stock Optimizado
            </span>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
            <div class="bg-slate-800/80 p-3 rounded-lg border border-slate-700">
              <div class="text-xs text-slate-400">Consumo Diario Prom.</div>
              <div class="text-lg font-extrabold text-blue-400 mt-1">${Math.round(dailyDemandKg)} kg/día</div>
            </div>
            <div class="bg-slate-800/80 p-3 rounded-lg border border-slate-700">
              <div class="text-xs text-slate-400">Stock de Seguridad</div>
              <div class="text-lg font-extrabold text-amber-400 mt-1">${safetyStockKg} kg (${safetyStockResmas} resmas)</div>
            </div>
            <div class="bg-slate-800/80 p-3 rounded-lg border border-slate-700">
              <div class="text-xs text-slate-400">Punto de Reorden (ROP)</div>
              <div class="text-lg font-extrabold text-emerald-400 mt-1">${reorderPointKg} kg (${reorderPointResmas} resmas)</div>
            </div>
            <div class="bg-slate-800/80 p-3 rounded-lg border border-slate-700">
              <div class="text-xs text-slate-400">Ahorro Mensual Est.</div>
              <div class="text-xl font-extrabold text-amber-300 mt-1">$${estimatedSavingsUSD.toLocaleString('en-US')} USD</div>
            </div>
          </div>

          <div class="bg-amber-950/40 border border-amber-500/30 rounded-lg p-3 text-xs text-amber-200 space-y-1">
            <div class="font-bold flex items-center"><i class="fas fa-lightbulb text-amber-400 mr-2"></i>Recomendación de Compra asistida por IA:</div>
            <p>Emite la orden de compra automáticamente cuando el stock disponible en bodega caiga a <strong>${reorderPointKg.toLocaleString('es-CO')} kg</strong>. Esto te protege durante los <strong>${leadTimeDays} días</strong> de tiempo de entrega del proveedor y evita paradas de máquina por valor de más de <strong>$${estimatedSavingsUSD.toLocaleString('en-US')} USD/mes</strong>.</p>
          </div>
        </div>
      `;
    }
  }

  // Load Prompt Template into Workshop Console
  function loadPromptTemplate(key) {
    const template = promptTemplates[key];
    if (!template) return;

    const textarea = document.getElementById('mod4-workshop-prompt-input');
    if (textarea) {
      textarea.value = template.prompt;
    }
  }

  // Execute Simulated AI Prompt in Workshop Console
  function executePromptTest() {
    const textarea = document.getElementById('mod4-workshop-prompt-input');
    const outputConsole = document.getElementById('mod4-workshop-output-console');
    const runBtn = document.getElementById('mod4-run-prompt-btn');

    if (!textarea || !outputConsole) return;
    const promptText = textarea.value.trim();

    if (!promptText) {
      alert('Por favor escribe o selecciona un prompt antes de ejecutar.');
      return;
    }

    if (runBtn) {
      runBtn.disabled = true;
      runBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i> Analizando datos de compras y mermas con IA...';
    }

    outputConsole.innerHTML = '<div class="text-amber-400 font-mono text-sm animate-pulse"><i class="fas fa-dolly mr-2"></i>Ejecutando algoritmo de análisis de sustratos, proveedores y mermas...</div>';

    setTimeout(() => {
      let simulatedResponse = '';

      if (promptText.includes('Propalcote') || promptText.includes('Stock de Seguridad') || promptText.includes('ROP')) {
        simulatedResponse = `📦 **CÁLCULO DE CONSUMO, STOCK DE SEGURIDAD Y PUNTO DE REORDEN (IA COMPRAS)**

1. **Análisis de Consumo Promedio**:
   • Tasa promedio mensual: 4,683 kg/mes.
   • Consumo promedio por orden: 202.7 kg/orden.

2. **Proyección Trimestre de Temporada Alta (+18% demanda)**:
   • Julio: 5,526 kg (Aproximadamente 111 resmas pliego).
   • Agosto: 5,526 kg.
   • Septiembre: 5,526 kg.
   • **Total Trimestre Requerido:** 16,578 kg (332 resmas).

3. **Parámetros de Inventario Óptimo**:
   • **Stock de Seguridad Relevado:** 2,763 kg (55 resmas).
   • **Punto de Reorden (ROP):** 4,973 kg (100 resmas).

4. **Lista de Verificación para Negociación**:
   ✔ Consolidar compra por 16.5 Toneladas en un solo pedido con entregas programadas.
   ✔ Solicitar descuento del 6.5% por volumen acumulado.
   ✔ Acordar inventario consignado en bodega de la imprenta sin pago anticipado.`;
      } else if (promptText.includes('Sulfatado') || promptText.includes('Proveedor') || promptText.includes('Homologación')) {
        simulatedResponse = `📋 **MATRIZ DE HOMOLOGACIÓN Y COMPARATIVA DE PROVEEDORES DE CARTÓN**

1. **Tabla Ponderada de Evaluación Multicriterio**:
┌──────────────┬────────┬──────────┬──────────┬─────────────┬──────────────┐
│ Proveedor    │ Precio │ Mecánica │ Blancura │ T. Entrega  │ Puntaje (100)│
├──────────────┼────────┼──────────┼──────────┼─────────────┼──────────────┤
│ Proveedor A  │ 22/30  │  30/30   │  20/20   │    10/20    │   **82/100** │
│ Proveedor B  │ 26/30  │  26/30   │  17/20   │    20/20    │   **89/100** ⭐│
│ Proveedor C  │ 30/30  │  22/30   │  15/20   │    16/20    │   **83/100** │
└──────────────┴────────┴──────────┴──────────┴─────────────┴──────────────┘

2. **Recomendación Técnica para Plegadiza Farmacéutica**:
   • **Ganador Recomendado:** **Proveedor B (Nacional)**. Su rigidez Mullen (7.8 kg/cm2) satisface los requerimientos de la estuchadora automática sin riesgo de atasco y ofrece entrega en solo 3 días, reduciendo el riesgo de stockout.

3. **Borrador de Correo de Negociación (Proveedor B)**:
   *"Estimado equipo de Ventas Proveedor B, confirmamos nuestro interés en cerrar el contrato de suministro de 25 toneladas de Cartón C1S 300g. Para formalizar la orden, solicitamos igualar el valor de USD $1,320/ton propuesto por la competencia manteniendo sus condiciones de entrega de 3 días..."*`;
      } else {
        simulatedResponse = `🛠️ **ANÁLISIS CAUSA-RAÍZ Y REDUCCIÓN DE MERMA EN IMPRENTA**

1. **5 Porqués Aplicados a la Causa Principal (Repinte en Cartón 350g)**:
   • ¿Por qué hubo 32% de merma por repinte? → La tinta no secó a tiempo en la pila de salida.
   • ¿Por qué no secó a tiempo? → La capa de barniz sobreimpreso retuvo humedad y la carga de tinta fue excesiva.
   • ¿Por qué fue excesiva la carga de tinta? → El prensista aumentó la densidad de pigmento para compensar la falta de brillo.
   • ¿Por qué faltaba brillo? → La mezcla de solución de mojado tenía un pH fuera de rango (3.8 en lugar de 4.8 a 5.5).
   • **Causa Raíz:** Falta de control estandarizado de pH y conductividad en el agua de mojadores antes de iniciar tirajes de cartón pesado.

2. **Acciones Correctivas y Preventivas**:
   ✔ Ajustar dosificación de aditivo de secado rápido (cobalto/manganeso) al 1.5%.
   ✔ Implementar polvo antirrepintante de grano grueso (35 micras) para cartones superiores a 300g.
   ✔ Calibración diaria de conductividad (rango objetivo: 1,400 - 1,800 µS/cm).

3. **SOP de Arranque de Impresión en 5 Pasos**:
   1. Inspección de datos digitales de pre-prensa y densidades objetivo.
   2. Verificación de pH (4.8-5.5) y temperatura del agua (10-12°C).
   3. Entintado previo de rodillos según escala de zona cromática.
   4. Puesta a tono en máximo 80 pliegos de prueba.
   5. Aprobación visual de tira de control y arranque de tiro comercial.`;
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
          moduleId: 4,
          promptText: promptText.substring(0, 80)
        });
      }
    }, 1200);
  }

  return {
    init,
    goToSlide,
    changeSlide,
    calculateInventoryOptimization,
    loadPromptTemplate,
    executePromptTest
  };
})();
