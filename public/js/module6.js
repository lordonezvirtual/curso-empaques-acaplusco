/**
 * Controlador Interactivo del Módulo 6: IA para Diseño de Empaques y Desarrollo de Productos
 * Plataforma IA en Impresión y Empaques - ACAPLUSCO S.A.S.
 */

window.AppModule6 = (function () {
  let currentSlide = 1;
  const totalSlides = 7;

  // Prompts predefinidos del Taller Práctico de Diseño de Empaques con IA
  const promptTemplates = {
    concepto_empaque: {
      name: 'Generación de Conceptos Visuales & Renders 3D de Packaging',
      prompt: `Actúa como Diseñador Industrial y Director de Arte especialista en empaques de consumo masivo (FMCG).

Quiero generar un concepto visual y render 3D hiperrealista para una nueva línea de empaques sostenibles de café orgánico gourmet:
- Tipo de empaque: Pouch flexible stand-up de cartón kraft laminado con válvula desgasificadora y cierre zipper.
- Estilo gráfico: Minimalista, tipografía artesanal elegante, ilustración botánica en foil dorado.
- Formato de venta: 500g.
- Público objetivo: Consumidores eco-conscious de segmento premium.

Por favor genera:
1. Un Prompt ultra detallado en inglés optimizado para Midjourney v6 / DALL-E 3 incluyendo especificaciones fotográficas (studio lighting, 8k resolution, photorealistic mockup, depth of field, octane render).
2. Propuesta de paleta de colores cromática con códigos Hexadecimales y equivalencias Pantone C.
3. Recomendación de tipografías y acabados de impresión (barniz reserva UV, stamping metálico, repujado seco).`
    },
    tendencias_benchmarking: {
      name: 'Investigación de Tendencias de Mercado & Benchmarking de Packaging',
      prompt: `Actúa como Especialista en Tendencias de Consumo, Neuromarketing y Eco-Diseño de Empaques.

Realiza un estudio de benchmarking y análisis de tendencias para el rediseño de un empaque de bebidas funcionales naturales en lata de aluminio de 355ml:

Generar:
1. Análisis de 3 tendencias globales dominantes en empaques de bebidas para este año (ej. Sustentabilidad radical, experiencia sensorial, transparencia de ingredientes).
2. Matriz de psicología del color aplicada a la categoría de bebidas saludables.
3. Evaluación de benchmarking competitivo: Comparación de la propuesta visual vs. 2 marcas líderes del mercado.
4. Recomendaciones de copys persuasivos y etiquetas informativas ("Clean Label") integradas en la diagramación del empaque.`
    },
    taller_propuesta_ia: {
      name: 'Brief Técnico-Estructural y Gráfico Completo con IA',
      prompt: `Actúa como Ingeniero de Desarrollo de Empaques y Diseñador Estructural CAD.

Voy a iniciar el desarrollo de un empaque estructural para una caja de regalo premium para botellas de aceite de oliva extravirgen:
- Estructura requerida: Caja rígida tipo libro con cuna interior de pulpa moldeada/cartón corrugado microcanal E.
- Sustrato exterior: Papel calandrado 150g sobre cartón piedra 1.5mm con laminado mate antirrayas.

Por favor redacta:
1. Un Brief Técnico e Industrial completo listo para entregar al departamento de Pre-Prensa y Prensa.
2. Especificaciones de prueba de resistencia a la compresión vertical (BCT) y caída libre (Drop Test).
3. Prompt detallado para generar el render del modelo desplegado 3D con plano mecánico de troquel (Dieline overlay) mediante ControlNet / Stable Diffusion.`
    }
  };

  function init() {
    setupEventListeners();
  }

  function setupEventListeners() {
    const prevBtn = document.getElementById('mod6-prev-slide-btn');
    const nextBtn = document.getElementById('mod6-next-slide-btn');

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

    const currentElem = document.getElementById(`mod6-slide-${currentSlide}`);
    const nextElem = document.getElementById(`mod6-slide-${targetSlide}`);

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
        moduleId: 6,
        slideTitle: getSlideTitle(currentSlide)
      });
    }
  }

  function goToSlide(slideNum) {
    if (slideNum === currentSlide) return;
    const dir = slideNum > currentSlide ? 1 : -1;
    const currentElem = document.getElementById(`mod6-slide-${currentSlide}`);
    const nextElem = document.getElementById(`mod6-slide-${slideNum}`);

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
        moduleId: 6,
        slideTitle: getSlideTitle(currentSlide)
      });
    }
  }

  function updateNavigationControls() {
    const prevBtn = document.getElementById('mod6-prev-slide-btn');
    const nextBtn = document.getElementById('mod6-next-slide-btn');
    const indicator = document.getElementById('mod6-slide-indicator');

    if (prevBtn) prevBtn.disabled = currentSlide === 1;
    if (nextBtn) nextBtn.disabled = currentSlide === totalSlides;
    if (indicator) indicator.textContent = `Diapositiva ${currentSlide} de ${totalSlides}`;

    // Timeline bullets highlighting
    for (let i = 1; i <= totalSlides; i++) {
      const bullet = document.getElementById(`mod6-bullet-${i}`);
      if (bullet) {
        if (i === currentSlide) {
          bullet.className = 'w-3 h-3 rounded-full bg-indigo-600 ring-4 ring-indigo-100 transition-all';
        } else if (i < currentSlide) {
          bullet.className = 'w-2.5 h-2.5 rounded-full bg-indigo-400 cursor-pointer transition-all';
        } else {
          bullet.className = 'w-2.5 h-2.5 rounded-full bg-slate-300 hover:bg-slate-400 cursor-pointer transition-all';
        }
      }
    }
  }

  function getSlideTitle(slideNum) {
    const titles = {
      1: 'Presentación del Módulo 6: IA para Diseño de Empaques y Desarrollo de Productos',
      2: 'Generación de Conceptos Visuales y Renders 3D Photorealistic',
      3: 'Investigación de Tendencias, Eco-Diseño y Benchmarking',
      4: 'Integración de IA con Software de Diseño CAD & ControlNet',
      5: 'Simulador Interactivo de Brief Técnico & Estructural',
      6: 'Consola de Prompts Industriales para Generación de Conceptos de Packaging',
      7: 'Finalización del Módulo 6 y Siguientes Pasos'
    };
    return titles[slideNum] || `Diapositiva ${slideNum}`;
  }

  // Generador dinámico de Brief de Diseño para Taller 1
  function generateDesignBriefPrompt() {
    const productCategory = document.getElementById('mod6-product-category')?.value || 'Alimentos Gourmet';
    const packagingType = document.getElementById('mod6-packaging-type')?.value || 'Caja Plegadiza Cartón C1S';
    const targetAudience = document.getElementById('mod6-target-audience')?.value || 'Segmento Premium Eco-Friendly';
    const visualStyle = document.getElementById('mod6-visual-style')?.value || 'Minimalista Orgánico Elegante';
    const finishing = document.getElementById('mod6-finishing')?.value || 'Stamping Dorado & Barniz UV Reserva';

    const outputTextarea = document.getElementById('mod6-generated-brief-output');
    if (!outputTextarea) return;

    const generatedPrompt = `Actúa como Director Creativo de Empaques e Ingeniero de Desarrollo de Producto.

Por favor genera una propuesta completa de diseño y prototipado visual para el siguiente producto:
- Categoría de Producto: ${productCategory}
- Tipo de Empaque: ${packagingType}
- Audiencia Objetivo: ${targetAudience}
- Estilo Visual Deseado: ${visualStyle}
- Acabados Especiales de Impresión: ${finishing}

Entregables requeridos:
1. Prompt fotográfico avanzado en inglés para generar el render 3D en Midjourney v6 / DALL-E 3 (studio lighting, 8k resolution, product packaging design, photorealistic mockup).
2. Concepto de identidad gráfica, paleta cromática (códigos HEX / Pantone) y tipografía principal.
3. Especificaciones del sustrato (gramaje en g/m2, caliper/calibre, acabado superficial) e idoneidad para el proceso de impresión (Offset, Flexo o Digital).
4. Puntos clave para la ficha técnica e inspección de calidad de troquelado y pegado.`;

    outputTextarea.value = generatedPrompt;

    if (window.AppAnimations) {
      window.AppAnimations.pulseButtonSuccess(document.getElementById('mod6-generate-btn'));
    }

    if (window.AppTracker) {
      window.AppTracker.logEvent('brief_generated', 5, {
        moduleId: 6,
        category: productCategory,
        type: packagingType
      });
    }
  }

  // Copiar prompt al portapapeles
  function copyPrompt(templateKey) {
    let textToCopy = '';
    if (templateKey === 'generated') {
      const outputElem = document.getElementById('mod6-generated-brief-output');
      textToCopy = outputElem ? outputElem.value : '';
    } else if (templateKey === 'console') {
      const consoleElem = document.getElementById('mod6-console-prompt-input');
      textToCopy = consoleElem ? consoleElem.value : '';
    } else if (promptTemplates[templateKey]) {
      textToCopy = promptTemplates[templateKey].prompt;
    }

    if (!textToCopy) return;

    navigator.clipboard.writeText(textToCopy).then(() => {
      const toast = document.getElementById('mod6-toast-copied');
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
    const inputElem = document.getElementById('mod6-console-prompt-input');
    if (!inputElem || !promptTemplates[templateKey]) return;

    inputElem.value = promptTemplates[templateKey].prompt;

    if (window.AppAnimations && event && event.currentTarget) {
      window.AppAnimations.pulseButtonSuccess(event.currentTarget);
    }
  }

  // Ejecutar simulación de prompt en consola (Slide 6)
  function runConsolePrompt() {
    const inputElem = document.getElementById('mod6-console-prompt-input');
    const responseElem = document.getElementById('mod6-console-response-output');
    const loadingElem = document.getElementById('mod6-console-loading');

    if (!inputElem || !inputElem.value.trim()) return;

    if (loadingElem) loadingElem.classList.remove('hidden');
    if (responseElem) responseElem.innerHTML = '<p class="text-slate-400 text-xs italic">Generando análisis y concepto de empaque asistido por IA...</p>';

    setTimeout(() => {
      if (loadingElem) loadingElem.classList.add('hidden');

      const mockResponse = `### 📦 PROPUESTA DE CONCEPTO Y RENDER DE EMPAQUE (IA GENERATIVA)

#### 1. Prompt Fotográfico Optimizado para Midjourney v6 / DALL-E 3
\`\`\`text
/imagine prompt: Ultra-realistic 3D render of a premium organic coffee stand-up pouch packaging, natural brown kraft paper texture with metallic gold foil leafing illustration of coffee plants, elegant serif typography, clean minimal design, studio lighting, soft shadows, sharp focus, 8k resolution, octane render, photorealistic mockup --ar 4:5 --v 6.0
\`\`\`

#### 2. Paleta Cromática y Tipografía Recomendada
- **Marrón Kraft Natural:** Hex #4A3525 • Pantone 4635 C (Transmite origen orgánico y sostenibilidad).
- **Verde Botánico:** Hex #2D5A27 • Pantone 7733 C (Representa frescura y certificación eco).
- **Oro Metálico:** Hex #D4AF37 • Acabado Stamping para resaltar calidad premium.
- **Tipografía:** *Playfair Display* (Títulos principal) & *Inter* (Información nutricional y textos secundarios).

#### 3. Especificaciones Técnicas y Materiales Industriales
- **Sustrato:** Complejo tri-laminado Kraft 60g / PET metalizado 12µ / PEBD 50µ (Barrera a humedad y oxígeno).
- **Proceso de Impresión:** Flexografía de Alta Definición (HD Flexo) a 5 tintas + Barniz Mate con Reserva UV.
- **Cierre y Seguridad:** Válvula desgasificadora unidireccional integrada y Cierre Zipper resellable.

#### 4. Ficha de Control de Calidad y Prototipado
- Tolerancia de registro gráfico vs. troquel: ± 0.3 mm.
- Prueba de hermeticidad de sellado por presión (Bubble Leak Test): > 0.8 bar.`;

      if (responseElem) {
        responseElem.innerHTML = mockResponse.replace(/\n/g, '<br>').replace(/### (.*?)(<br>|$)/g, '<h4 class="font-bold text-indigo-700 text-sm mt-3 mb-1">$1</h4>').replace(/#### (.*?)(<br>|$)/g, '<h5 class="font-bold text-slate-900 text-xs mt-2 mb-1">$1</h5>').replace(/```text(.*?)```/gs, '<div class="bg-slate-900 text-emerald-400 p-2.5 rounded-lg font-mono text-[11px] my-2 select-all">$1</div>');
      }

      if (window.AppTracker) {
        window.AppTracker.logEvent('run_prompt_simulation', 6, {
          moduleId: 6,
          promptLength: inputElem.value.length
        });
      }
    }, 1200);
  }

  return {
    init,
    changeSlide,
    goToSlide,
    generateDesignBriefPrompt,
    copyPrompt,
    loadPresetPrompt,
    runConsolePrompt
  };
})();

document.addEventListener('DOMContentLoaded', () => {
  if (window.AppModule6) window.AppModule6.init();
});
