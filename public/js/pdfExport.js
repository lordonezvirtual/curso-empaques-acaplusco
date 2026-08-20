/**
 * Módulo de Exportación y Descarga de PDF (Módulo 1 y Módulo 2)
 * Plataforma IA en Impresión y Empaques
 * Fix: Posicionamiento absoluto y html2canvas scrollY:0 para evitar PDF en blanco.
 */

window.AppPdfExport = (function () {

  function downloadModule1Pdf() {
    const student = window.AppAuth ? window.AppAuth.getStudent() : null;
    const email = student ? student.email : 'Estudiante_Anonimo';

    // Temporary container positioned cleanly for html2canvas
    const pdfContainer = document.createElement('div');
    pdfContainer.id = 'pdf-render-container';
    pdfContainer.style.position = 'fixed';
    pdfContainer.style.top = '0';
    pdfContainer.style.left = '0';
    pdfContainer.style.width = '790px';
    pdfContainer.style.padding = '30px';
    pdfContainer.style.backgroundColor = '#ffffff';
    pdfContainer.style.color = '#0f172a';
    pdfContainer.style.fontFamily = 'Helvetica, Arial, sans-serif';
    pdfContainer.style.zIndex = '-9999';
    pdfContainer.style.boxSizing = 'border-box';

    pdfContainer.innerHTML = `
      <div style="border-bottom: 3px solid #0284c7; padding-bottom: 12px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <h1 style="font-size: 20px; font-weight: bold; color: #0f172a; margin: 0;">ACAPLUSCO S.A.S. - Clúster Impresión y Packaging</h1>
          <h2 style="font-size: 14px; font-weight: 600; color: #0284c7; margin: 4px 0 0 0;">Curso 5: IA para Diseño, Producción y Comercialización de Empaques</h2>
        </div>
        <div style="text-align: right; font-size: 11px; color: #475569;">
          <p style="margin: 0; font-weight: bold; color: #0f172a;">MÓDULO 1</p>
          <p style="margin: 2px 0 0 0;">Fecha: ${new Date().toLocaleDateString('es-CO')}</p>
        </div>
      </div>

      <div style="background-color: #f1f5f9; padding: 12px 16px; border-radius: 8px; margin-bottom: 20px; border-left: 4px solid #0284c7;">
        <h3 style="margin: 0 0 4px 0; font-size: 14px; color: #0f172a; font-weight: bold;">GUÍA EJECUTIVA Y TALLER PRÁCTICO DEL MÓDULO 1</h3>
        <p style="margin: 0; font-size: 12px; color: #334155;"><strong>Tema:</strong> Fundamentos de Inteligencia Artificial Aplicada a la Industria de Impresión y Empaque</p>
        <p style="margin: 4px 0 0 0; font-size: 12px; color: #334155;"><strong>Estudiante Registrado:</strong> ${email}</p>
      </div>

      <h3 style="font-size: 15px; font-weight: bold; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-top: 14px;">1. Objetivos de Aprendizaje del Módulo 1</h3>
      <p style="font-size: 12px; color: #334155; line-height: 1.5; margin-top: 6px;">Comprender cómo la Inteligencia Artificial transforma los procesos comerciales, de costeo, pre-prensa y operativos en empresas manufactureras de impresos y soluciones de empaque.</p>

      <h3 style="font-size: 15px; font-weight: bold; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-top: 18px;">2. Matriz Comparativa: IA Generativa vs IA Analítica</h3>
      <table style="width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 11px;">
        <thead>
          <tr style="background-color: #0f172a; color: #ffffff;">
            <th style="padding: 8px; border: 1px solid #cbd5e1; text-align: left; width: 25%;">Tipo de IA</th>
            <th style="padding: 8px; border: 1px solid #cbd5e1; text-align: left; width: 35%;">Función Principal</th>
            <th style="padding: 8px; border: 1px solid #cbd5e1; text-align: left; width: 40%;">Casos de Aplicación en Empaques</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold; color: #0284c7;">IA Generativa</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #1e293b;">Creación de nuevos contenidos, propuestas comerciales, prompts y diseños.</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #1e293b;">Elaboración automática de cartas de cotización, copys y renders de empaques.</td>
          </tr>
          <tr style="background-color: #f8fafc;">
            <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold; color: #059669;">IA Analítica</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #1e293b;">Análisis de datos numéricos, predicción y control de procesos.</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #1e293b;">Inspección visual de defectos offset/flexo, control de mermas y demanda de papel.</td>
          </tr>
        </tbody>
      </table>

      <h3 style="font-size: 15px; font-weight: bold; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-top: 18px;">3. Framework R-C-T-R-F para Ingeniería de Prompts</h3>
      <ul style="font-size: 11px; color: #334155; line-height: 1.6; padding-left: 18px; margin-top: 8px;">
        <li style="margin-bottom: 3px;"><strong>R (Rol):</strong> Definir la identidad experta (ej. <em>"Actúa como Ingeniero de Pre-prensa"</em>).</li>
        <li style="margin-bottom: 3px;"><strong>C (Contexto):</strong> Proporcionar datos del producto, tipo de sustrato (Folding Kraft), tintas y cliente.</li>
        <li style="margin-bottom: 3px;"><strong>T (Tarea):</strong> Indicar el entregable deseado (ej. <em>"Generar desglose de costo y carta comercial"</em>).</li>
        <li style="margin-bottom: 3px;"><strong>R (Restricciones):</strong> Especificar límites de costos, tiempos de entregas o certificación FSC.</li>
        <li style="margin-bottom: 3px;"><strong>F (Formato):</strong> Solicitar salida estructurada en tabla Markdown o informe ejecutivo.</li>
      </ul>

      <h3 style="font-size: 15px; font-weight: bold; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-top: 18px;">4. Prompt Modelo de Cotización y Pre-prensa (Taller Práctico)</h3>
      <div style="background-color: #1e293b; color: #f8fafc; padding: 12px; border-radius: 6px; font-family: monospace; font-size: 10px; margin-top: 8px; line-height: 1.4;">
        Actúa como un Ingeniero Comercial Senior de la Industria Flexográfica. Genera una estructura formal de cotización y propuesta técnica para 10,000 cajas plegadizas en Cartón Folding Kraft 300g con barniz base agua brillante. Incluye resumen de sustrato, desglose de costos por proceso (impresión, troquelado, pegado) y propuesta de valor sostenible.
      </div>

      <div style="margin-top: 25px; border-top: 2px dashed #cbd5e1; padding-top: 10px; text-align: center; font-size: 10px; color: #64748b;">
        Certificado de Finalización del Módulo 1 • ACAPLUSCO S.A.S. • Registro de Trazabilidad en PostgreSQL
      </div>
    `;

    document.body.appendChild(pdfContainer);

    // Wait 150ms for layout stability before capturing with html2pdf
    setTimeout(() => {
      const opt = {
        margin:       [10, 10, 10, 10],
        filename:     `Syllabus_Empaques_Modulo1_${email.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true, scrollY: 0, scrollX: 0, windowWidth: 1000, backgroundColor: '#ffffff' },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };

      if (window.html2pdf) {
        window.html2pdf().set(opt).from(pdfContainer).save().then(() => {
          if (pdfContainer.parentNode) pdfContainer.parentNode.removeChild(pdfContainer);
          if (window.AppTracker) {
            window.AppTracker.logEvent('pdf_download', 7, { document: 'Guia_Ejecutiva_Modulo_1.pdf', moduleId: 1 });
          }
        }).catch(err => {
          console.error('Error generating PDF:', err);
          if (pdfContainer.parentNode) pdfContainer.parentNode.removeChild(pdfContainer);
        });
      } else {
        alert('La librería PDF no se cargó correctamente.');
        if (pdfContainer.parentNode) pdfContainer.parentNode.removeChild(pdfContainer);
      }
    }, 150);
  }

  function downloadModule2Pdf() {
    const student = window.AppAuth ? window.AppAuth.getStudent() : null;
    const email = student ? student.email : 'Estudiante_Anonimo';

    const pdfContainer = document.createElement('div');
    pdfContainer.id = 'pdf-render-container-2';
    pdfContainer.style.position = 'fixed';
    pdfContainer.style.top = '0';
    pdfContainer.style.left = '0';
    pdfContainer.style.width = '790px';
    pdfContainer.style.padding = '30px';
    pdfContainer.style.backgroundColor = '#ffffff';
    pdfContainer.style.color = '#0f172a';
    pdfContainer.style.fontFamily = 'Helvetica, Arial, sans-serif';
    pdfContainer.style.zIndex = '-9999';
    pdfContainer.style.boxSizing = 'border-box';

    pdfContainer.innerHTML = `
      <div style="border-bottom: 3px solid #059669; padding-bottom: 12px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <h1 style="font-size: 20px; font-weight: bold; color: #0f172a; margin: 0;">ACAPLUSCO S.A.S. - Clúster Impresión y Packaging</h1>
          <h2 style="font-size: 14px; font-weight: 600; color: #059669; margin: 4px 0 0 0;">Curso 5: IA para Diseño, Producción y Comercialización de Empaques</h2>
        </div>
        <div style="text-align: right; font-size: 11px; color: #475569;">
          <p style="margin: 0; font-weight: bold; color: #0f172a;">MÓDULO 2</p>
          <p style="margin: 2px 0 0 0;">Fecha: ${new Date().toLocaleDateString('es-CO')}</p>
        </div>
      </div>

      <div style="background-color: #ecfdf5; padding: 12px 16px; border-radius: 8px; margin-bottom: 20px; border-left: 4px solid #059669;">
        <h3 style="margin: 0 0 4px 0; font-size: 14px; color: #065f46; font-weight: bold;">ESTRUCTURA DE COSTOS Y PLANTILLA DE COTIZACIÓN - MÓDULO 2</h3>
        <p style="margin: 0; font-size: 12px; color: #047857;"><strong>Tema:</strong> IA para Costos y Elaboración de Cotizaciones en Impresión y Empaques</p>
        <p style="margin: 4px 0 0 0; font-size: 12px; color: #047857;"><strong>Estudiante Registrado:</strong> ${email}</p>
      </div>

      <h3 style="font-size: 15px; font-weight: bold; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">1. Desglose Estándar de Variables de Costeo Industrial</h3>
      <table style="width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 11px;">
        <thead>
          <tr style="background-color: #0f172a; color: #ffffff;">
            <th style="padding: 8px; border: 1px solid #cbd5e1; text-align: left; width: 30%;">Componente de Costo</th>
            <th style="padding: 8px; border: 1px solid #cbd5e1; text-align: left; width: 35%;">Criterio de Cálculo en Imprenta</th>
            <th style="padding: 8px; border: 1px solid #cbd5e1; text-align: left; width: 35%;">Optimización por IA</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold; color: #0f172a;">Sustrato / Papel</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #334155;">Área del pliego, gramaje (g/m²), tiraje + merma.</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #059669; font-weight: bold;">Optimización de imposición de corte (-14% desperdicio).</td>
          </tr>
          <tr style="background-color: #f8fafc;">
            <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold; color: #0f172a;">Pre-prensa / CTP</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #334155;">Número de planchas impresoras según tintas.</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #059669; font-weight: bold;">Validación preflight automática de archivos.</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold; color: #0f172a;">Impresión & Acabados</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #334155;">Horas máquina, barniz base agua/UV, troquelado.</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #059669; font-weight: bold;">Cálculo preciso de velocidad óptima de máquina.</td>
          </tr>
        </tbody>
      </table>

      <h3 style="font-size: 15px; font-weight: bold; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-top: 18px;">2. Modelo de Cotización Ejecutiva Generada por IA</h3>
      <div style="background-color: #f8fafc; border: 1px solid #cbd5e1; padding: 12px; border-radius: 6px; font-size: 11px; margin-top: 8px;">
        <p style="margin: 0; font-weight: bold; color: #0284c7;">COTIZACIÓN MODELO - CAJAS PLEGADIZAS 15,000 UNIDADES</p>
        <p style="margin: 4px 0 0 0; color: #334155;">• Costo Total de Producción: $1,641.25 USD</p>
        <p style="margin: 2px 0 0 0; color: #334155;">• Margen Comercial Sugerido (35%): $883.75 USD</p>
        <p style="margin: 4px 0 0 0; font-weight: bold; color: #0f172a; font-size: 12px;">• PRECIO FINAL AL CLIENTE: $2,525.00 USD ($0.168 / unidad)</p>
      </div>

      <div style="margin-top: 25px; border-top: 2px dashed #cbd5e1; padding-top: 10px; text-align: center; font-size: 10px; color: #64748b;">
        Certificado de Finalización del Módulo 2 • ACAPLUSCO S.A.S. • Registro de Trazabilidad en PostgreSQL
      </div>
    `;

    document.body.appendChild(pdfContainer);

    setTimeout(() => {
      const opt = {
        margin:       [10, 10, 10, 10],
        filename:     `Syllabus_Empaques_Modulo2_${email.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true, scrollY: 0, scrollX: 0, windowWidth: 1000, backgroundColor: '#ffffff' },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };

      if (window.html2pdf) {
        window.html2pdf().set(opt).from(pdfContainer).save().then(() => {
          if (pdfContainer.parentNode) pdfContainer.parentNode.removeChild(pdfContainer);
          if (window.AppTracker) {
            window.AppTracker.logEvent('pdf_download', 7, { document: 'Guia_Ejecutiva_Modulo_2.pdf', moduleId: 2 });
          }
        }).catch(err => {
          console.error('Error generating PDF:', err);
          if (pdfContainer.parentNode) pdfContainer.parentNode.removeChild(pdfContainer);
        });
      } else {
        alert('La librería PDF no se cargó correctamente.');
        if (pdfContainer.parentNode) pdfContainer.parentNode.removeChild(pdfContainer);
      }
    }, 150);
  }

  function downloadModule3Pdf() {
    const student = window.AppAuth ? window.AppAuth.getStudent() : null;
    const email = student ? student.email : 'Estudiante_Anonimo';

    const pdfContainer = document.createElement('div');
    pdfContainer.id = 'pdf-render-container-3';
    pdfContainer.style.position = 'fixed';
    pdfContainer.style.top = '0';
    pdfContainer.style.left = '0';
    pdfContainer.style.width = '790px';
    pdfContainer.style.padding = '30px';
    pdfContainer.style.backgroundColor = '#ffffff';
    pdfContainer.style.color = '#0f172a';
    pdfContainer.style.fontFamily = 'Helvetica, Arial, sans-serif';
    pdfContainer.style.zIndex = '-9999';
    pdfContainer.style.boxSizing = 'border-box';

    pdfContainer.innerHTML = `
      <div style="border-bottom: 3px solid #7c3aed; padding-bottom: 12px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <h1 style="font-size: 20px; font-weight: bold; color: #0f172a; margin: 0;">ACAPLUSCO S.A.S. - Clúster Impresión y Packaging</h1>
          <h2 style="font-size: 14px; font-weight: 600; color: #7c3aed; margin: 4px 0 0 0;">Curso 5: IA para Diseño, Producción y Comercialización de Empaques</h2>
        </div>
        <div style="text-align: right; font-size: 11px; color: #475569;">
          <p style="margin: 0; font-weight: bold; color: #0f172a;">MÓDULO 3</p>
          <p style="margin: 2px 0 0 0;">Fecha: ${new Date().toLocaleDateString('es-CO')}</p>
        </div>
      </div>

      <div style="background-color: #f5f3ff; padding: 12px 16px; border-radius: 8px; margin-bottom: 20px; border-left: 4px solid #7c3aed;">
        <h3 style="margin: 0 0 4px 0; font-size: 14px; color: #5b21b6; font-weight: bold;">INFORME EJECUTIVO Y TALLER PRÁCTICO DEL MÓDULO 3</h3>
        <p style="margin: 0; font-size: 12px; color: #6d28d9;"><strong>Tema:</strong> IA para Planeación de Producción, Optimización de Procesos e Innovación</p>
        <p style="margin: 4px 0 0 0; font-size: 12px; color: #6d28d9;"><strong>Estudiante Registrado:</strong> ${email}</p>
      </div>

      <h3 style="font-size: 15px; font-weight: bold; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">1. Pilares de Optimización Productiva con IA</h3>
      <table style="width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 11px;">
        <thead>
          <tr style="background-color: #0f172a; color: #ffffff;">
            <th style="padding: 8px; border: 1px solid #cbd5e1; text-align: left; width: 30%;">Área Productiva</th>
            <th style="padding: 8px; border: 1px solid #cbd5e1; text-align: left; width: 35%;">Reto Tradicional (Bottleneck)</th>
            <th style="padding: 8px; border: 1px solid #cbd5e1; text-align: left; width: 35%;">Solución IA & SMED</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold; color: #0f172a;">Impresión Flexo/Offset</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #334155;">Tiempos muertos por lavado de tinteros no secuenciados.</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #7c3aed; font-weight: bold;">Secuenciación por familias cromáticas (-55% tiempos muertos).</td>
          </tr>
          <tr style="background-color: #f8fafc;">
            <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold; color: #0f172a;">Troquelado & Pegado</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #334155;">Ajustes de presión y reglas de hendido a prueba y error.</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #7c3aed; font-weight: bold;">Precarga de parámetros QR y protocolos SMED digitales.</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold; color: #0f172a;">Diseño e Innovación</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #334155;">Demora en maquetación 3D y pruebas de barrera física.</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #7c3aed; font-weight: bold;">Generación de renders fotorrealistas y estructuras mono-material.</td>
          </tr>
        </tbody>
      </table>

      <h3 style="font-size: 15px; font-weight: bold; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-top: 18px;">2. Matriz de Indicadores OEE Optimizado</h3>
      <div style="background-color: #f8fafc; border: 1px solid #cbd5e1; padding: 12px; border-radius: 6px; font-size: 11px; margin-top: 8px;">
        <p style="margin: 0; font-weight: bold; color: #7c3aed;">RESULTADOS DE SIMULACIÓN DE PLANTA (5 ÓRDENES DE TRABAJO)</p>
        <p style="margin: 4px 0 0 0; color: #334155;">• Disminución de Tiempos de Cambio: de 225 min a 98 min (Ahorro: 127 minutos por turno).</p>
        <p style="margin: 2px 0 0 0; color: #334155;">• Incremento de Capacidad: +13,600 empaques impresos por jornada.</p>
        <p style="margin: 4px 0 0 0; font-weight: bold; color: #0f172a; font-size: 12px;">• INDICADOR OEE PROYECTADO: 84% (Nivel Clase Mundial)</p>
      </div>

      <div style="margin-top: 25px; border-top: 2px dashed #cbd5e1; padding-top: 10px; text-align: center; font-size: 10px; color: #64748b;">
        Certificado de Finalización del Módulo 3 • ACAPLUSCO S.A.S. • Registro de Trazabilidad en PostgreSQL
      </div>
    `;

    document.body.appendChild(pdfContainer);

    setTimeout(() => {
      const opt = {
        margin:       [10, 10, 10, 10],
        filename:     `Syllabus_Empaques_Modulo3_${email.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true, scrollY: 0, scrollX: 0, windowWidth: 1000, backgroundColor: '#ffffff' },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };

      if (window.html2pdf) {
        window.html2pdf().set(opt).from(pdfContainer).save().then(() => {
          if (pdfContainer.parentNode) pdfContainer.parentNode.removeChild(pdfContainer);
          if (window.AppTracker) {
            window.AppTracker.logEvent('pdf_download', 7, { document: 'Guia_Ejecutiva_Modulo_3.pdf', moduleId: 3 });
          }
        }).catch(err => {
          console.error('Error generating PDF:', err);
          if (pdfContainer.parentNode) pdfContainer.parentNode.removeChild(pdfContainer);
        });
      } else {
        alert('La librería PDF no se cargó correctamente.');
        if (pdfContainer.parentNode) pdfContainer.parentNode.removeChild(pdfContainer);
      }
    }, 150);
  }

  function downloadModule4Pdf() {
    const student = window.AppAuth ? window.AppAuth.getStudent() : null;
    const email = student ? student.email : 'Estudiante_Anonimo';

    const pdfContainer = document.createElement('div');
    pdfContainer.id = 'pdf-render-container-4';
    pdfContainer.style.position = 'fixed';
    pdfContainer.style.top = '0';
    pdfContainer.style.left = '0';
    pdfContainer.style.width = '790px';
    pdfContainer.style.padding = '30px';
    pdfContainer.style.backgroundColor = '#ffffff';
    pdfContainer.style.color = '#0f172a';
    pdfContainer.style.fontFamily = 'Helvetica, Arial, sans-serif';
    pdfContainer.style.zIndex = '-9999';
    pdfContainer.style.boxSizing = 'border-box';

    pdfContainer.innerHTML = `
      <div style="border-bottom: 3px solid #d97706; padding-bottom: 12px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <h1 style="font-size: 20px; font-weight: bold; color: #0f172a; margin: 0;">ACAPLUSCO S.A.S. - Clúster Impresión y Packaging</h1>
          <h2 style="font-size: 14px; font-weight: 600; color: #d97706; margin: 4px 0 0 0;">Curso 5: IA para Diseño, Producción y Comercialización de Empaques</h2>
        </div>
        <div style="text-align: right; font-size: 11px; color: #475569;">
          <p style="margin: 0; font-weight: bold; color: #0f172a;">MÓDULO 4</p>
          <p style="margin: 2px 0 0 0;">Fecha: ${new Date().toLocaleDateString('es-CO')}</p>
        </div>
      </div>

      <div style="background-color: #fffbeb; padding: 12px 16px; border-radius: 8px; margin-bottom: 20px; border-left: 4px solid #d97706;">
        <h3 style="margin: 0 0 4px 0; font-size: 14px; color: #92400e; font-weight: bold;">INFORME EJECUTIVO Y TALLER PRÁCTICO DEL MÓDULO 4</h3>
        <p style="margin: 0; font-size: 12px; color: #b45309;"><strong>Tema:</strong> IA para Compras, Inventarios y Control de Materiales</p>
        <p style="margin: 4px 0 0 0; font-size: 12px; color: #b45309;"><strong>Estudiante Registrado:</strong> ${email}</p>
      </div>

      <h3 style="font-size: 15px; font-weight: bold; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">1. Estrategia de Inventario y Homologación de Proveedores</h3>
      <table style="width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 11px;">
        <thead>
          <tr style="background-color: #0f172a; color: #ffffff;">
            <th style="padding: 8px; border: 1px solid #cbd5e1; text-align: left; width: 30%;">Área de Insumos</th>
            <th style="padding: 8px; border: 1px solid #cbd5e1; text-align: left; width: 35%;">Reto Tradicional</th>
            <th style="padding: 8px; border: 1px solid #cbd5e1; text-align: left; width: 35%;">Solución IA Integrada</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold; color: #0f172a;">Sustratos y Papel</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #334155;">Paradas por desabastecimiento o sobrecosto por inventario estancado.</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #d97706; font-weight: bold;">Cálculo automatizado de ROP y Stock de Seguridad predictivo.</td>
          </tr>
          <tr style="background-color: #f8fafc;">
            <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold; color: #0f172a;">Fichas Técnicas</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #334155;">Comparación manual compleja de especificaciones de cartón y tintas.</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #d97706; font-weight: bold;">Matriz de homologación ponderada (Mullen, Blancura, T. Entrega).</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold; color: #0f172a;">Control de Mermas</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #334155;">Merma de arranque elevada por repinte o mal registro de prensa.</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #d97706; font-weight: bold;">Análisis 5 Porqués Causa-Raíz y SOP de arranque en 5 pasos.</td>
          </tr>
        </tbody>
      </table>

      <h3 style="font-size: 15px; font-weight: bold; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-top: 18px;">2. Parámetros de Inventario y Ahorro Estimado (Taller)</h3>
      <div style="background-color: #f8fafc; border: 1px solid #cbd5e1; padding: 12px; border-radius: 6px; font-size: 11px; margin-top: 8px;">
        <p style="margin: 0; font-weight: bold; color: #d97706;">RESULTADOS DEL MODELO DE INVENTARIO Y REPOSICIÓN PREDICTIVA</p>
        <p style="margin: 4px 0 0 0; color: #334155;">• Punto de Reorden (ROP) Sugerido: Compra programada en ventana de seguridad.</p>
        <p style="margin: 2px 0 0 0; color: #334155;">• Mitigación de Merma: Reducción esperada del 35% en desperdicios de arranque en tirajes offset/flexo.</p>
        <p style="margin: 4px 0 0 0; font-weight: bold; color: #0f172a; font-size: 12px;">• AHORRO ESTIMADO EN GESTIÓN DE MATERIALES: ~8.2% del presupuesto de compras.</p>
      </div>

      <div style="margin-top: 25px; border-top: 2px dashed #cbd5e1; padding-top: 10px; text-align: center; font-size: 10px; color: #64748b;">
        Certificado de Finalización del Módulo 4 • ACAPLUSCO S.A.S. • Registro de Trazabilidad en PostgreSQL
      </div>
    `;

    document.body.appendChild(pdfContainer);

    setTimeout(() => {
      const opt = {
        margin:       [10, 10, 10, 10],
        filename:     `Syllabus_Empaques_Modulo4_${email.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true, scrollY: 0, scrollX: 0, windowWidth: 1000, backgroundColor: '#ffffff' },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };

      if (window.html2pdf) {
        window.html2pdf().set(opt).from(pdfContainer).save().then(() => {
          if (pdfContainer.parentNode) pdfContainer.parentNode.removeChild(pdfContainer);
          if (window.AppTracker) {
            window.AppTracker.logEvent('pdf_download', 7, { document: 'Guia_Ejecutiva_Modulo_4.pdf', moduleId: 4 });
          }
        }).catch(err => {
          console.error('Error generating PDF:', err);
          if (pdfContainer.parentNode) pdfContainer.parentNode.removeChild(pdfContainer);
        });
      } else {
        alert('La librería PDF no se cargó correctamente.');
        if (pdfContainer.parentNode) pdfContainer.parentNode.removeChild(pdfContainer);
      }
    }, 150);
  }

  function downloadModule5Pdf() {
    const student = window.AppAuth ? window.AppAuth.getStudent() : null;
    const email = student ? student.email : 'Estudiante_Anonimo';

    const pdfContainer = document.createElement('div');
    pdfContainer.id = 'pdf-render-container-5';
    pdfContainer.style.position = 'fixed';
    pdfContainer.style.top = '0';
    pdfContainer.style.left = '0';
    pdfContainer.style.width = '790px';
    pdfContainer.style.padding = '30px';
    pdfContainer.style.backgroundColor = '#ffffff';
    pdfContainer.style.color = '#0f172a';
    pdfContainer.style.fontFamily = 'Helvetica, Arial, sans-serif';
    pdfContainer.style.zIndex = '-9999';
    pdfContainer.style.boxSizing = 'border-box';

    pdfContainer.innerHTML = `
      <div style="border-bottom: 3px solid #7e22ce; padding-bottom: 12px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <h1 style="font-size: 20px; font-weight: bold; color: #0f172a; margin: 0;">ACAPLUSCO S.A.S. - Clúster Impresión y Packaging</h1>
          <h2 style="font-size: 14px; font-weight: 600; color: #7e22ce; margin: 4px 0 0 0;">Curso 5: IA para Diseño, Producción y Comercialización de Empaques</h2>
        </div>
        <div style="text-align: right; font-size: 11px; color: #475569;">
          <p style="margin: 0; font-weight: bold; color: #0f172a;">MÓDULO 5</p>
          <p style="margin: 2px 0 0 0;">Fecha: ${new Date().toLocaleDateString('es-CO')}</p>
        </div>
      </div>

      <div style="background-color: #faf5ff; padding: 12px 16px; border-radius: 8px; margin-bottom: 20px; border-left: 4px solid #7e22ce;">
        <h3 style="margin: 0 0 4px 0; font-size: 14px; color: #6b21a8; font-weight: bold;">GUÍA EJECUTIVA Y INFORME DE CALIDAD DEL MÓDULO 5</h3>
        <p style="margin: 0; font-size: 12px; color: #7e22ce;"><strong>Tema:</strong> IA para Calidad, Defectología y Mejora Continua en Imprenta y Packaging</p>
        <p style="margin: 4px 0 0 0; font-size: 12px; color: #7e22ce;"><strong>Estudiante Registrado:</strong> ${email}</p>
      </div>

      <h3 style="font-size: 15px; font-weight: bold; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">1. Matriz de Defectología Industrial & Acciones Correctivas (RCA)</h3>
      <table style="width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 11px;">
        <thead>
          <tr style="background-color: #0f172a; color: #ffffff;">
            <th style="padding: 8px; border: 1px solid #cbd5e1; text-align: left; width: 25%;">Defecto Frecuente</th>
            <th style="padding: 8px; border: 1px solid #cbd5e1; text-align: left; width: 35%;">Causa Raíz Principal</th>
            <th style="padding: 8px; border: 1px solid #cbd5e1; text-align: left; width: 40%;">Acción Correctiva & Preventiva (CAPA)</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold; color: #0f172a;">Desprendimiento Tinta Flexo</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #334155;">Tensión dyne baja (<38 dynes/cm) por suciedad en electrodo corona.</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #7e22ce; font-weight: bold;">Limpieza programada y verificación con lápiz prueba dyne.</td>
          </tr>
          <tr style="background-color: #f8fafc;">
            <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold; color: #0f172a;">Variación Delta E > 2.0</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #334155;">Descalibración en tintero offset o inconsistencia en viscosidad.</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #7e22ce; font-weight: bold;">Inspección espectrofotométrica continua y curvas de densidad.</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold; color: #0f172a;">Fractura de Fibra en Hendido</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #334155;">Humedad del cartón baja (<5%) o matriz de troquel sobredimensionada.</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #7e22ce; font-weight: bold;">Acondicionamiento de sustrato y protocolo SMED para ajuste de prensa.</td>
          </tr>
        </tbody>
      </table>

      <h3 style="font-size: 15px; font-weight: bold; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-top: 18px;">2. Metodología de Análisis 5 Porqués & Ishikawa asistida por IA</h3>
      <div style="background-color: #f8fafc; border: 1px solid #cbd5e1; padding: 12px; border-radius: 6px; font-size: 11px; margin-top: 8px;">
        <p style="margin: 0; font-weight: bold; color: #7e22ce;">RESUMEN DE METODOLOGÍA RCA E INDICADORES DE CALIDAD</p>
        <p style="margin: 4px 0 0 0; color: #334155;">• Framework 5 Porqués: Inferencia lógica para llegar a la causa raíz de procesos y no conformidades.</p>
        <p style="margin: 2px 0 0 0; color: #334155;">• Plan CAPA Digital: Registro y control de acciones inmediatas y preventivas con seguimiento de KPIs.</p>
        <p style="margin: 4px 0 0 0; font-weight: bold; color: #0f172a; font-size: 12px;">• INDICADORES META: OEE > 85% | Tolerancia Cromática Delta E ≤ 1.5 | Reclamaciones de Cliente < 0.3%</p>
      </div>

      <div style="margin-top: 25px; border-top: 2px dashed #cbd5e1; padding-top: 10px; text-align: center; font-size: 10px; color: #64748b;">
        Certificado de Finalización del Módulo 5 • ACAPLUSCO S.A.S. • Registro de Trazabilidad en PostgreSQL
      </div>
    `;

    document.body.appendChild(pdfContainer);

    setTimeout(() => {
      const opt = {
        margin:       [10, 10, 10, 10],
        filename:     `Syllabus_Empaques_Modulo5_${email.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true, scrollY: 0, scrollX: 0, windowWidth: 1000, backgroundColor: '#ffffff' },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };

      if (window.html2pdf) {
        window.html2pdf().set(opt).from(pdfContainer).save().then(() => {
          if (pdfContainer.parentNode) pdfContainer.parentNode.removeChild(pdfContainer);
          if (window.AppTracker) {
            window.AppTracker.logEvent('pdf_download', 7, { document: 'Guia_Ejecutiva_Modulo_5.pdf', moduleId: 5 });
          }
        }).catch(err => {
          console.error('Error generating PDF:', err);
          if (pdfContainer.parentNode) pdfContainer.parentNode.removeChild(pdfContainer);
        });
      } else {
        alert('La librería PDF no se cargó correctamente.');
        if (pdfContainer.parentNode) pdfContainer.parentNode.removeChild(pdfContainer);
      }
    }, 150);
  }

  function downloadModule6Pdf() {
    const student = window.AppAuth ? window.AppAuth.getStudent() : null;
    const email = student ? student.email : 'Estudiante_Anonimo';

    const pdfContainer = document.createElement('div');
    pdfContainer.id = 'pdf-render-container';
    pdfContainer.style.position = 'fixed';
    pdfContainer.style.top = '0';
    pdfContainer.style.left = '0';
    pdfContainer.style.width = '790px';
    pdfContainer.style.padding = '30px';
    pdfContainer.style.backgroundColor = '#ffffff';
    pdfContainer.style.color = '#0f172a';
    pdfContainer.style.fontFamily = 'Helvetica, Arial, sans-serif';
    pdfContainer.style.zIndex = '-9999';
    pdfContainer.style.boxSizing = 'border-box';

    pdfContainer.innerHTML = `
      <div style="border-bottom: 3px solid #4f46e5; padding-bottom: 12px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <h1 style="font-size: 20px; font-weight: bold; color: #0f172a; margin: 0;">ACAPLUSCO S.A.S. - Clúster Impresión y Packaging</h1>
          <h2 style="font-size: 14px; font-weight: 600; color: #4f46e5; margin: 4px 0 0 0;">Curso 5: IA para Diseño, Producción y Comercialización de Empaques</h2>
        </div>
        <div style="text-align: right; font-size: 11px; color: #475569;">
          <p style="margin: 0; font-weight: bold; color: #0f172a;">MÓDULO 6</p>
          <p style="margin: 2px 0 0 0;">Fecha: ${new Date().toLocaleDateString('es-CO')}</p>
        </div>
      </div>

      <div style="background-color: #eef2ff; padding: 12px 16px; border-radius: 8px; margin-bottom: 20px; border-left: 4px solid #4f46e5;">
        <h3 style="margin: 0 0 4px 0; font-size: 14px; color: #3730a3; font-weight: bold;">GUÍA EJECUTIVA Y PROTOCOLO DE DISEÑO DE EMPAQUES DEL MÓDULO 6</h3>
        <p style="margin: 0; font-size: 12px; color: #4338ca;"><strong>Tema:</strong> IA para Diseño de Empaques, Renders 3D, Eco-Diseño y Desarrollo de Productos</p>
        <p style="margin: 4px 0 0 0; font-size: 12px; color: #4338ca;"><strong>Estudiante Registrado:</strong> ${email}</p>
      </div>

      <h3 style="font-size: 15px; font-weight: bold; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">1. Pilares del Prototipado y Desarrollo de Empaques con IA</h3>
      <table style="width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 11px;">
        <thead>
          <tr style="background-color: #0f172a; color: #ffffff;">
            <th style="padding: 8px; border: 1px solid #cbd5e1; text-align: left; width: 28%;">Fase de Diseño</th>
            <th style="padding: 8px; border: 1px solid #cbd5e1; text-align: left; width: 34%;">Herramientas & Prompts</th>
            <th style="padding: 8px; border: 1px solid #cbd5e1; text-align: left; width: 38%;">Entregable Industrial</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold; color: #0f172a;">Conceptos Visuales & 3D</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #334155;">Midjourney v6 / DALL-E 3 (8k octane render, studio lighting).</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #4338ca; font-weight: bold;">Renders 3D photorealistic para validación de cliente.</td>
          </tr>
          <tr style="background-color: #f8fafc;">
            <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold; color: #0f172a;">Eco-Diseño & Neuromarketing</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #334155;">Matriz de psicología de color y materiales sustentables.</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #4338ca; font-weight: bold;">Propuesta de sustrato biodegradable y paleta Pantone.</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold; color: #0f172a;">Integración CAD & Pre-Prensa</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #334155;">ControlNet (Canny / Lineart) mapeado sobre troquel 2D.</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #4338ca; font-weight: bold;">Artes con sangrado y pestañas libres de tinta.</td>
          </tr>
        </tbody>
      </table>

      <h3 style="font-size: 15px; font-weight: bold; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-top: 18px;">2. Prompt Fotográfico Industrial de Referencia</h3>
      <div style="background-color: #1e1b4b; color: #a5b4fc; padding: 12px; border-radius: 6px; font-family: monospace; font-size: 10px; margin-top: 8px; line-height: 1.4;">
        /imagine prompt: Ultra-realistic commercial product render of a sustainable kraft paper stand-up pouch packaging for organic coffee, gold foil leafing illustration, minimal serif typography, dramatic studio lighting, octane render, 8k resolution, photorealistic mockup --ar 4:5 --v 6.0
      </div>

      <div style="margin-top: 25px; border-top: 2px dashed #cbd5e1; padding-top: 10px; text-align: center; font-size: 10px; color: #64748b;">
        Certificado de Finalización del Módulo 6 • ACAPLUSCO S.A.S. • Registro de Trazabilidad en PostgreSQL
      </div>
    `;

    document.body.appendChild(pdfContainer);

    setTimeout(() => {
      const opt = {
        margin:       [10, 10, 10, 10],
        filename:     `Syllabus_Empaques_Modulo6_${email.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true, scrollY: 0, scrollX: 0, windowWidth: 1000, backgroundColor: '#ffffff' },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };

      if (window.html2pdf) {
        window.html2pdf().set(opt).from(pdfContainer).save().then(() => {
          if (pdfContainer.parentNode) pdfContainer.parentNode.removeChild(pdfContainer);
          if (window.AppTracker) {
            window.AppTracker.logEvent('pdf_download', 7, { document: 'Guia_Ejecutiva_Modulo_6.pdf', moduleId: 6 });
          }
        }).catch(err => {
          console.error('Error generating PDF:', err);
          if (pdfContainer.parentNode) pdfContainer.parentNode.removeChild(pdfContainer);
        });
      } else {
        alert('La librería PDF no se cargó correctamente.');
        if (pdfContainer.parentNode) pdfContainer.parentNode.removeChild(pdfContainer);
      }
    }, 150);
  }

  function downloadModule7Pdf() {
    const student = window.AppAuth ? window.AppAuth.getStudent() : null;
    const email = student ? student.email : 'Estudiante_Anonimo';

    const pdfContainer = document.createElement('div');
    pdfContainer.id = 'pdf-render-container';
    pdfContainer.style.position = 'fixed';
    pdfContainer.style.top = '0';
    pdfContainer.style.left = '0';
    pdfContainer.style.width = '790px';
    pdfContainer.style.padding = '30px';
    pdfContainer.style.backgroundColor = '#ffffff';
    pdfContainer.style.color = '#0f172a';
    pdfContainer.style.fontFamily = 'Helvetica, Arial, sans-serif';
    pdfContainer.style.zIndex = '-9999';
    pdfContainer.style.boxSizing = 'border-box';

    pdfContainer.innerHTML = `
      <div style="border-bottom: 3px solid #2563eb; padding-bottom: 12px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <h1 style="font-size: 20px; font-weight: bold; color: #0f172a; margin: 0;">ACAPLUSCO S.A.S. - Clúster Impresión y Packaging</h1>
          <h2 style="font-size: 14px; font-weight: 600; color: #2563eb; margin: 4px 0 0 0;">Curso 5: IA para Diseño, Producción y Comercialización de Empaques</h2>
        </div>
        <div style="text-align: right; font-size: 11px; color: #475569;">
          <p style="margin: 0; font-weight: bold; color: #0f172a;">MÓDULO 7 (TALLER INTEGRADOR)</p>
          <p style="margin: 2px 0 0 0;">Fecha: ${new Date().toLocaleDateString('es-CO')}</p>
        </div>
      </div>

      <div style="background-color: #eff6ff; padding: 12px 16px; border-radius: 8px; margin-bottom: 20px; border-left: 4px solid #2563eb;">
        <h3 style="margin: 0 0 4px 0; font-size: 14px; color: #1e40af; font-weight: bold;">INFORME DEL TALLER INTEGRADOR Y COTIZACIÓN AUTOMATIZADA CON IA</h3>
        <p style="margin: 0; font-size: 12px; color: #1e3a8a;"><strong>Tema:</strong> Automatización del Proceso Completo desde la Solicitud del Cliente hasta la Oferta Comercial</p>
        <p style="margin: 4px 0 0 0; font-size: 12px; color: #1e3a8a;"><strong>Estudiante Registrado:</strong> ${email}</p>
      </div>

      <h3 style="font-size: 15px; font-weight: bold; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px;">1. Resumen de Fases del Taller Integrador</h3>
      <table style="width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 11px;">
        <thead>
          <tr style="background-color: #0f172a; color: #ffffff;">
            <th style="padding: 8px; border: 1px solid #cbd5e1; text-align: left; width: 28%;">Fase del Proceso</th>
            <th style="padding: 8px; border: 1px solid #cbd5e1; text-align: left; width: 34%;">Actividad Integrada con IA</th>
            <th style="padding: 8px; border: 1px solid #cbd5e1; text-align: left; width: 38%;">Resultado Empresarial</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold; color: #0f172a;">1. Requerimiento & Materiales</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #334155;">Análisis de brief, tolerancia dimensional y selección de sustratos.</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #2563eb; font-weight: bold;">Ficha técnica e industrial de empaque.</td>
          </tr>
          <tr style="background-color: #f8fafc;">
            <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold; color: #0f172a;">2. Costeo & Cotización IA</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #334155;">Motor financiero de materiales, CTP, prensa, troquel y mermas.</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #2563eb; font-weight: bold;">Estructura de costos y margen comercial.</td>
          </tr>
          <tr>
            <td style="padding: 8px; border: 1px solid #cbd5e1; font-weight: bold; color: #0f172a;">3. Propuesta Comercial Ejecutiva</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #334155;">Generación de carta comercial, compromisos de calidad y entregas.</td>
            <td style="padding: 8px; border: 1px solid #cbd5e1; color: #2563eb; font-weight: bold;">Propuesta económica formal de entrega inmediata.</td>
          </tr>
        </tbody>
      </table>

      <h3 style="font-size: 15px; font-weight: bold; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-top: 18px;">2. Prompt Integrador de Cotización Completa</h3>
      <div style="background-color: #1e293b; color: #93c5fd; padding: 12px; border-radius: 6px; font-family: monospace; font-size: 10px; margin-top: 8px; line-height: 1.4;">
        Actúa como Director Comercial y de Operaciones en Packaging. Elabora una oferta técnica y comercial completa para 15,000 cajas plegadizas en Cartón Folding Kraft 320g/m² con laminado mate, estampado al calor dorado y barniz reserva UV. Incluye especificaciones de CTP, desglose analítico de materiales y tiempos de despacho.
      </div>

      <div style="margin-top: 25px; border-top: 2px dashed #cbd5e1; padding-top: 10px; text-align: center; font-size: 10px; color: #64748b;">
        Certificado de Finalización del Módulo 7 (Taller Integrador) • ACAPLUSCO S.A.S. • Registro de Trazabilidad en PostgreSQL
      </div>
    `;

    document.body.appendChild(pdfContainer);

    setTimeout(() => {
      const opt = {
        margin:       [10, 10, 10, 10],
        filename:     `Syllabus_Empaques_Modulo7_${email.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`,
        image:        { type: 'jpeg', quality: 0.98 },
        html2canvas:  { scale: 2, useCORS: true, scrollY: 0, scrollX: 0, windowWidth: 1000, backgroundColor: '#ffffff' },
        jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
      };

      if (window.html2pdf) {
        window.html2pdf().set(opt).from(pdfContainer).save().then(() => {
          if (pdfContainer.parentNode) pdfContainer.parentNode.removeChild(pdfContainer);
          if (window.AppTracker) {
            window.AppTracker.logEvent('pdf_download', 7, { document: 'Guia_Ejecutiva_Modulo_7.pdf', moduleId: 7 });
          }
        }).catch(err => {
          console.error('Error generating PDF:', err);
          if (pdfContainer.parentNode) pdfContainer.parentNode.removeChild(pdfContainer);
        });
      } else {
        alert('La librería PDF no se cargó correctamente.');
        if (pdfContainer.parentNode) pdfContainer.parentNode.removeChild(pdfContainer);
      }
    }, 150);
  }

  function downloadModule8Pdf() {
    const student = window.AppAuth ? window.AppAuth.getStudent() : null;
    const email = student ? student.email : 'Estudiante_Anonimo';

    const pdfContainer = document.createElement('div');
    pdfContainer.id = 'pdf-render-container';
    pdfContainer.style.position = 'fixed';
    pdfContainer.style.top = '0';
    pdfContainer.style.left = '0';
    pdfContainer.style.width = '790px';
    pdfContainer.style.padding = '30px';
    pdfContainer.style.backgroundColor = '#ffffff';
    pdfContainer.style.color = '#0f172a';
    pdfContainer.style.fontFamily = 'Helvetica, Arial, sans-serif';
    pdfContainer.style.zIndex = '-9999';
    pdfContainer.style.boxSizing = 'border-box';

    pdfContainer.innerHTML = `
      <div style="border-bottom: 3px solid #2563eb; padding-bottom: 12px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center;">
        <div>
          <h1 style="font-size: 20px; font-weight: bold; color: #0f172a; margin: 0;">ACAPLUSCO S.A.S. - Clúster Impresión y Packaging</h1>
          <h2 style="font-size: 14px; font-weight: 600; color: #2563eb; margin: 4px 0 0 0;">Curso 5: IA para Diseño, Producción y Comercialización de Empaques</h2>
        </div>
        <div style="text-align: right; font-size: 11px; color: #475569;">
          <p style="margin: 0; font-weight: bold; color: #0f172a;">MÓDULO 8</p>
          <p style="margin: 2px 0 0 0;">Fecha: ${new Date().toLocaleDateString('es-CO')}</p>
        </div>
      </div>

      <div style="background-color: #f1f5f9; padding: 12px 16px; border-radius: 8px; margin-bottom: 20px; border-left: 4px solid #2563eb;">
        <h3 style="margin: 0 0 4px 0; font-size: 14px; color: #0f172a; font-weight: bold;">GUÍA EJECUTIVA Y MANUAL DE VENTAS CON IA (MÓDULO 8)</h3>
        <p style="margin: 0; font-size: 12px; color: #334155;"><strong>Tema:</strong> IA para Ventas, Negociación Comercial y el Empaque como Decisor de Compra</p>
        <p style="margin: 4px 0 0 0; font-size: 12px; color: #334155;"><strong>Estudiante Registrado:</strong> ${email}</p>
      </div>

      <h3 style="font-size: 15px; font-weight: bold; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-top: 14px;">1. Ejes Estratégicos del Módulo 8</h3>
      <ul style="font-size: 11px; color: #334155; line-height: 1.6; margin-top: 6px; padding-left: 20px;">
        <li><strong>Neuromarketing Visual:</strong> Maximizar la fijación ocular en góndola (zona 1.30m - 1.60m) y valor percibido con acabados de lujo (stamping, barniz mate).</li>
        <li><strong>Empaque Omnicanal:</strong> Integración de QR dinámicos para trazabilidad de origen y experiencia unboxing en e-commerce.</li>
        <li><strong>Propuestas Automatizadas:</strong> Reducción de tiempo de respuesta de RFQs de 3 días a menos de 5 minutos mediante IA generativa.</li>
        <li><strong>Estrategia de Negociación:</strong> Manejo de objeciones comerciales (precios, plazos de pago y mínimos) sin recortar margen de utilidad.</li>
      </ul>

      <h3 style="font-size: 15px; font-weight: bold; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-top: 18px;">2. Prompts Clave de Comercialización</h3>
      <div style="background-color: #0f172a; color: #34d399; padding: 12px; border-radius: 6px; font-family: monospace; font-size: 10px; margin-top: 10px;">
        Actúa como Director Comercial Senior de Empaques. Genera una propuesta comercial ejecutiva de valor para un cliente de alimentos procesados que requiere 100k bolsas Doypack, desmontando la objeción de precio más bajo de la competencia a través del valor técnico de barrera al oxígeno y entregas parciales Just-in-Time.
      </div>
    `;

    document.body.appendChild(pdfContainer);

    const opt = {
      margin: 10,
      filename: `Guia_Ejecutiva_Modulo_8_${email.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2, scrollY: 0, useCORS: true },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };

    setTimeout(() => {
      if (window.html2pdf) {
        window.html2pdf().set(opt).from(pdfContainer).save().then(() => {
          if (pdfContainer.parentNode) pdfContainer.parentNode.removeChild(pdfContainer);
          if (window.AppTracker) {
            window.AppTracker.logEvent('pdf_download', 7, { document: 'Guia_Ejecutiva_Modulo_8.pdf', moduleId: 8 });
          }
        }).catch(err => {
          console.error('Error generating PDF:', err);
          if (pdfContainer.parentNode) pdfContainer.parentNode.removeChild(pdfContainer);
        });
      } else {
        alert('La librería PDF no se cargó correctamente.');
        if (pdfContainer.parentNode) pdfContainer.parentNode.removeChild(pdfContainer);
      }
    }, 150);
  }

  return {
    downloadModule1Pdf,
    downloadModule2Pdf,
    downloadModule3Pdf,
    downloadModule4Pdf,
    downloadModule5Pdf,
    downloadModule6Pdf,
    downloadModule7Pdf,
    downloadModule8Pdf
  };
})();
