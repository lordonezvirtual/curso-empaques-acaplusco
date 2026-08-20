/**
 * Controlador Interactivo del Módulo 8: IA para Ventas, Negociación y Comercialización
 * Plataforma IA en Impresión y Empaques - ACAPLUSCO S.A.S.
 */

window.AppModule8 = (function () {
  let currentSlide = 1;
  const totalSlides = 7;

  // Prompts predefinidos del Taller Práctico de Ventas y Comercialización de Empaques con IA
  const promptTemplates = {
    propuesta_comercial: {
      name: 'Generación de Propuesta Comercial y Técnica Ejecutiva',
      prompt: `Actúa como Director Comercial Senior especialista en empaques industriales y consumo masivo (FMCG).

Quiero redactar una propuesta comercial ejecutiva e irresistible para un cliente clave del sector de alimentos procesados:
- Requerimiento del cliente: 100,000 bolsas Doypack (Stand-up Pouch) bilaminadas Kraft/PE con cierre zipper y ventana transparente.
- Especificaciones: Impresión flexográfica 4 tintas, sellado hermético superior, capacidad 250g.
- Desafío principal: El cliente considera que nuestro costo por millar es 6% superior al de un competidor local.

Por favor genera:
1. Una Propuesta Ejecutiva estructurada en 4 bloques (Resumen de Valor, Especificaciones Técnicas, Garantías de Servicio y Estructura Económica).
2. Argumentario de valor agregado (trazabilidad de materia prima, cero defectos de sellado, entrega Just-in-Time).
3. Tres opciones de escalonamiento de precios por volumen (100k, 250k y 500k unidades) para incentivar la compra a mayor escala.`
    },
    simulacion_negociacion: {
      name: 'Simulador de Negociación Comercial y Manejo de Objeciones',
      prompt: `Actúa como un Gerente de Compras (Procurement Manager) muy experimentado e inflexible de una multinacional de bebidas.

Voy a presentar la cotización anual de empaques corrugados para sus líneas de exportación:
- Situación: Hemos ajustado las tarifas un 5.5% debido al incremento global en el costo de la bobina de papel kraft y energía.
- Tu postura inicial: Exiges congelar precios del año anterior o amenaza con licitar el 40% del volumen con otro proveedor.

Desarrolla una simulación de diálogo comercial (Roleplay):
1. Formula 3 objeciones agresivas basadas en costo por unidad, plazos de pago (pasar de 30 a 90 días) y penalizaciones por mora en entregas.
2. Proporciona para cada objeción la estrategia de respuesta óptima que debe usar nuestro ejecutivo comercial para cerrar el acuerdo sin sacrificar el margen.`
    },
    auditoria_anaquel: {
      name: 'Auditoría de Persuasión Visual y Omnicanalidad (QR/Neuromarketing)',
      prompt: `Actúa como Consultor en Neuromarketing, Visual Merchandising y Estrategia Omnicanal de Empaques.

Realiza una auditoría comercial y estratégica para el rediseño del empaque de una marca de snacks saludables premium:

Generar:
1. Matriz de jerarquía visual en anaquel (Zona caliente de fijación ocular, contraste de color y legibilidad a 2 metros).
2. Estrategia de Empaque Conectado (Omnicanal): Diseño de contenido interactivo tras un código QR dinámico en el empaque (ej. Trazabilidad de origen, recetas interactivas, programa de fidelización).
3. Recomendación de copys y gatillos mentales ("Trigger Words") para aumentar la tasa de conversión en góndola y e-commerce.`
    }
  };

  function init() {
    setupEventListeners();
  }

  function setupEventListeners() {
    const prevBtn = document.getElementById('mod8-prev-slide-btn');
    const nextBtn = document.getElementById('mod8-next-slide-btn');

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

    const currentElem = document.getElementById(`mod8-slide-${currentSlide}`);
    const nextElem = document.getElementById(`mod8-slide-${targetSlide}`);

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
        moduleId: 8,
        slideTitle: getSlideTitle(currentSlide)
      });
    }
  }

  function goToSlide(slideNum) {
    if (slideNum === currentSlide) return;
    const dir = slideNum > currentSlide ? 1 : -1;
    const currentElem = document.getElementById(`mod8-slide-${currentSlide}`);
    const nextElem = document.getElementById(`mod8-slide-${slideNum}`);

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
        moduleId: 8,
        slideTitle: getSlideTitle(currentSlide)
      });
    }
  }

  function updateNavigationControls() {
    const prevBtn = document.getElementById('mod8-prev-slide-btn');
    const nextBtn = document.getElementById('mod8-next-slide-btn');
    const indicator = document.getElementById('mod8-slide-indicator');

    if (prevBtn) prevBtn.disabled = currentSlide === 1;
    if (nextBtn) nextBtn.disabled = currentSlide === totalSlides;
    if (indicator) indicator.textContent = `Diapositiva ${currentSlide} de ${totalSlides}`;

    // Actualización visual de la línea de tiempo
    for (let i = 1; i <= totalSlides; i++) {
      const bullet = document.getElementById(`mod8-bullet-${i}`);
      if (bullet) {
        if (i === currentSlide) {
          bullet.className = 'w-3 h-3 rounded-full bg-blue-600 ring-4 ring-blue-100 transition-all';
        } else if (i < currentSlide) {
          bullet.className = 'w-2.5 h-2.5 rounded-full bg-blue-400 cursor-pointer transition-all';
        } else {
          bullet.className = 'w-2.5 h-2.5 rounded-full bg-slate-300 hover:bg-slate-400 cursor-pointer transition-all';
        }
      }
    }
  }

  function getSlideTitle(slideNum) {
    const titles = {
      1: 'Presentación del Módulo 8: IA para Ventas, Negociación y Comercialización',
      2: 'Persuasión Visual, Neuromarketing y Posicionamiento en Anaquel',
      3: 'El Empaque Omnicanal: Códigos QR Dinámicos y Experiencia Unboxing',
      4: 'Elaboración Automatizada de Propuestas Comerciales y Trazabilidad de Valor',
      5: 'Simulador Interactivo de Propuestas Comerciales y Cotización Ejecutiva',
      6: 'Consola de Prompts de Ventas y Simulador de Negociación Comercial con IA',
      7: 'Marco Normativo Colombiano y Cierre Integrador del Curso'
    };
    return titles[slideNum] || `Diapositiva ${slideNum}`;
  }

  // Generador dinámico de Propuestas Comerciales para Taller Práctico
  function generateSalesProposalPrompt() {
    const clientSector = document.getElementById('mod8-client-sector')?.value || 'Alimentos & Bebidas';
    const packagingType = document.getElementById('mod8-pkg-type')?.value || 'Bolsa Flexible Doypack con Zipper';
    const orderVolume = document.getElementById('mod8-order-volume')?.value || '50,000 unidades';
    const valueProp = document.getElementById('mod8-value-prop')?.value || 'Sostenibilidad Reciclable & Alta Barrera a Oxígeno';
    const clientObjection = document.getElementById('mod8-client-objection')?.value || 'Precio por millar superior a la competencia';

    const outputTextarea = document.getElementById('mod8-generated-proposal-output');
    if (!outputTextarea) return;

    const generatedPrompt = `Actúa como Gerente Comercial y Especialista en Negociaciones de Empaques Industriales.

Redacta una propuesta comercial técnica y económica personalizada para el siguiente escenario:
- Sector del Cliente: ${clientSector}
- Tipo de Empaque: ${packagingType}
- Volumen de Pedido: ${orderVolume}
- Propuesta Principal de Valor: ${valueProp}
- Principal Objeción del Cliente: ${clientObjection}

Entregables requeridos:
1. Redacción de propuesta comercial de 1 página formal, destacando retorno de inversión (ROI) e impacto de marca.
2. Matriz comparativa de Beneficio vs. Costo para desmontar la objeción del cliente (${clientObjection}).
3. Estructura de escala de precios por volumen para cierre rápido de contrato.
4. Guión de 3 puntos clave para la llamada o reunión ejecutiva de cierre de venta.`;

    outputTextarea.value = generatedPrompt;

    if (window.AppAnimations) {
      window.AppAnimations.pulseButtonSuccess(document.getElementById('mod8-generate-btn'));
    }

    if (window.AppTracker) {
      window.AppTracker.logEvent('proposal_generated', 5, {
        moduleId: 8,
        sector: clientSector,
        volume: orderVolume
      });
    }
  }

  // Calculadora interactiva de ROI Comercial y Valor del Empaque (Slide 5)
  function calculateSalesProposalROI() {
    const costPerUnit = parseFloat(document.getElementById('mod8-calc-cost')?.value || 1200);
    const salePricePerUnit = parseFloat(document.getElementById('mod8-calc-price')?.value || 1650);
    const volume = parseFloat(document.getElementById('mod8-calc-volume')?.value || 50000);
    const premiumPct = parseFloat(document.getElementById('mod8-calc-premium')?.value || 8);

    const marginPerUnit = salePricePerUnit - costPerUnit;
    const totalMarginCurrent = marginPerUnit * volume;

    // Con optimización comercial asistida por IA
    const newPricePerUnit = salePricePerUnit * (1 + (premiumPct / 100));
    const newMarginPerUnit = newPricePerUnit - costPerUnit;
    const totalMarginNew = newMarginPerUnit * volume;

    const marginIncrease = totalMarginNew - totalMarginCurrent;

    const currentMarginElem = document.getElementById('mod8-res-current-margin');
    const newMarginElem = document.getElementById('mod8-res-new-margin');
    const profitIncreaseElem = document.getElementById('mod8-res-increase');

    if (currentMarginElem) currentMarginElem.textContent = `$${totalMarginCurrent.toLocaleString('es-CO')} COP`;
    if (newMarginElem) newMarginElem.textContent = `$${totalMarginNew.toLocaleString('es-CO')} COP`;
    if (profitIncreaseElem) profitIncreaseElem.textContent = `+$${marginIncrease.toLocaleString('es-CO')} COP (+${((marginIncrease / totalMarginCurrent) * 100).toFixed(1)}%)`;
  }

  // Copiar prompt al portapapeles
  function copyPrompt(templateKey) {
    let textToCopy = '';
    if (templateKey === 'generated') {
      const outputElem = document.getElementById('mod8-generated-proposal-output');
      textToCopy = outputElem ? outputElem.value : '';
    } else if (templateKey === 'console') {
      const consoleElem = document.getElementById('mod8-console-prompt-input');
      textToCopy = consoleElem ? consoleElem.value : '';
    } else if (promptTemplates[templateKey]) {
      textToCopy = promptTemplates[templateKey].prompt;
    }

    if (!textToCopy) return;

    navigator.clipboard.writeText(textToCopy).then(() => {
      const toast = document.getElementById('mod8-toast-copied');
      if (toast) {
        toast.classList.remove('hidden');
        setTimeout(() => toast.classList.add('hidden'), 2500);
      }
    }).catch(err => {
      console.error('Error al copiar al portapapeles:', err);
    });
  }

  // Cargar prompt predefinido en la consola interactiva (Slide 6)
  function loadPresetPrompt(templateKey) {
    const inputElem = document.getElementById('mod8-console-prompt-input');
    if (!inputElem || !promptTemplates[templateKey]) return;

    inputElem.value = promptTemplates[templateKey].prompt;

    if (window.AppAnimations && event && event.currentTarget) {
      window.AppAnimations.pulseButtonSuccess(event.currentTarget);
    }
  }

  // Ejecutar simulación de prompt en consola (Slide 6)
  function runConsolePrompt() {
    const inputElem = document.getElementById('mod8-console-prompt-input');
    const responseElem = document.getElementById('mod8-console-response-output');
    const loadingElem = document.getElementById('mod8-console-loading');

    if (!inputElem || !inputElem.value.trim()) return;

    if (loadingElem) loadingElem.classList.remove('hidden');
    if (responseElem) responseElem.innerHTML = '<p class="text-slate-400 text-xs italic">Simulando respuesta de estrategia comercial y negociación asistida por IA...</p>';

    setTimeout(() => {
      if (loadingElem) loadingElem.classList.add('hidden');

      const mockResponse = `### 🤝 ESTRATEGIA COMERCIAL Y SIMULADOR DE NEGOCIACIÓN CON IA

#### 1. Propuesta Comercial Ejecutiva de Valor
- **Título:** Propuesta de Alianza Estratégica en Empaques de Alta Eficiencia y Sostenibilidad.
- **Punto Clave:** Reducción del 14% en merma de producto por falla de barrera mediante sustrato multilaminado de grado alimenticio.
- **Servicio Incluido:** Asistencia de preprensa sin costo adicional y entrega fragmentada Just-In-Time para no saturar los almacenes del cliente.

#### 2. Matriz de Respuestas frente a Objeciones Frecuentes
- **Objeción 1: "El precio de la competencia es un 6% más bajo."**
  - *Respuesta Sugerida:* "Comprendemos la diferencia inicial. Sin embargo, nuestro empaque incluye barrera EVOH garantizada con 0% de migración que extiende la vida en anaquel en 45 días adicionales. Esto representa un ahorro proyectado del 12% por devoluciones de producto no vendido."
- **Objeción 2: "Requerimos 90 días de plazo de pago en lugar de 30 días."**
  - *Respuesta Sugerida:* "Podemos extender el plazo a 60 días al vincular una orden programada semestral por 250,000 unidades, asegurando además la reserva de sustratos en bodega a precio congelado."

#### 3. Escalamiento de Precios por Volumen
- **50,000 unidades:** $1,650 COP / unidad (Estándar).
- **100,000 unidades:** $1,520 COP / unidad (-7.8% de descuento por escala).
- **250,000 unidades:** $1,410 COP / unidad (-14.5% de descuento con entregas parciales mensuales).

#### 4. Conclusión Comercial y Cierre
La propuesta optimizada permite defender la rentabilidad de la imprenta mientras se le brinda al comprador razones técnicas cuantificables para no decidir únicamente por precio.`;

      if (responseElem) {
        responseElem.innerHTML = mockResponse
          .replace(/\n/g, '<br>')
          .replace(/### (.*?)(<br>|$)/g, '<h4 class="font-bold text-blue-700 text-sm mt-3 mb-1">$1</h4>')
          .replace(/#### (.*?)(<br>|$)/g, '<h5 class="font-bold text-slate-900 text-xs mt-2 mb-1">$1</h5>')
          .replace(/```text(.*?)```/gs, '<div class="bg-slate-900 text-emerald-400 p-2.5 rounded-lg font-mono text-[11px] my-2 select-all">$1</div>');
      }

      if (window.AppTracker) {
        window.AppTracker.logEvent('run_prompt_simulation', 6, {
          moduleId: 8,
          promptLength: inputElem.value.length
        });
      }
    }, 1200);
  }

  return {
    init,
    changeSlide,
    goToSlide,
    generateSalesProposalPrompt,
    calculateSalesProposalROI,
    copyPrompt,
    loadPresetPrompt,
    runConsolePrompt
  };
})();

document.addEventListener('DOMContentLoaded', () => {
  if (window.AppModule8) window.AppModule8.init();
});
