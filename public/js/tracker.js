/**
 * Motor de Trazabilidad y Seguimiento de Actividades de Estudiantes
 * Plataforma IA en Impresión y Empaques
 */

window.AppTracker = (function () {

  async function logEvent(activityType, slideIndex = 1, details = {}) {
    const student = window.AppAuth ? window.AppAuth.getStudent() : null;
    const email = student ? student.email : null;

    if (!email) {
      console.warn('⚡ Actividad no registrada en servidor: Estudiante no ha ingresado correo.');
      return;
    }

    try {
      const response = await fetch('/api/activity/log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          moduleId: details.moduleId || (window.activeModule || 1),
          activityType,
          slideIndex,
          details: {
            ...details,
            userAgent: navigator.userAgent,
            timestamp: new Date().toISOString()
          }
        })
      });

      const data = await response.json();
      if (data.success) {
        updateProgressBar(data.currentProgress);
      }
    } catch (err) {
      console.error('Error logging activity event:', err);
    }
  }

  async function fetchSummary() {
    const student = window.AppAuth ? window.AppAuth.getStudent() : null;
    if (!student || !student.email) return null;

    try {
      const response = await fetch(`/api/activity/summary?email=${encodeURIComponent(student.email)}`);
      const data = await response.json();
      return data;
    } catch (err) {
      console.error('Error fetching student summary:', err);
      return null;
    }
  }

  function updateProgressBar(percentage) {
    const bar = document.getElementById('module-progress-bar');
    const text = document.getElementById('module-progress-text');
    if (bar) bar.style.width = `${percentage}%`;
    if (text) text.textContent = `${percentage}% Completado`;
  }

  async function renderTraceabilityModal() {
    const modalBody = document.getElementById('traceability-timeline-content');
    if (!modalBody) return;

    modalBody.innerHTML = '<div class="text-center py-8"><i class="fas fa-spinner fa-spin text-3xl text-cyan-400"></i><p class="mt-2 text-slate-400">Cargando trazabilidad desde PostgreSQL...</p></div>';

    const summary = await fetchSummary();
    if (!summary || !summary.activities || summary.activities.length === 0) {
      modalBody.innerHTML = '<div class="text-center py-8 text-slate-400"><i class="fas fa-history text-4xl mb-3 opacity-40"></i><p>Aún no hay actividades registradas para este correo.</p></div>';
      return;
    }

    let html = `<div class="mb-4 bg-slate-800/80 p-4 rounded-xl border border-slate-700 flex justify-between items-center">
      <div>
        <p class="text-xs text-slate-400 uppercase font-semibold tracking-wider">Estudiante Registrado</p>
        <p class="text-sm font-bold text-cyan-400">${summary.email}</p>
      </div>
      <div class="text-right">
        <p class="text-xs text-slate-400 uppercase font-semibold tracking-wider">Total de Interacciones</p>
        <p class="text-lg font-bold text-emerald-400">${summary.totalActivities}</p>
      </div>
    </div>`;

    html += '<div class="relative border-l-2 border-cyan-500/30 ml-4 space-y-6 py-2">';

    summary.activities.forEach((act) => {
      let icon = 'fa-eye';
      let title = 'Vista de Diapositiva';
      let badgeClass = 'bg-blue-900/60 text-blue-300 border-blue-700';

      if (act.activity_type === 'login') {
        icon = 'fa-sign-in-alt';
        title = 'Inicio de Sesión';
        badgeClass = 'bg-emerald-900/60 text-emerald-300 border-emerald-700';
      } else if (act.activity_type === 'prompt_test') {
        icon = 'fa-robot';
        title = 'Prueba de Prompt en Taller Práctico';
        badgeClass = 'bg-purple-900/60 text-purple-300 border-purple-700';
      } else if (act.activity_type === 'pdf_download') {
        icon = 'fa-file-pdf';
        title = 'Descarga de Documento PDF';
        badgeClass = 'bg-amber-900/60 text-amber-300 border-amber-700';
      }

      const dateStr = new Date(act.created_at).toLocaleString('es-CO', {
        dateStyle: 'medium',
        timeStyle: 'short'
      });

      let detailsText = '';
      if (act.details) {
        if (typeof act.details === 'object') {
          detailsText = act.details.promptName || act.details.action || JSON.stringify(act.details);
        } else {
          detailsText = act.details;
        }
      }

      html += `
        <div class="relative pl-6">
          <div class="absolute -left-[17px] top-0 w-8 h-8 rounded-full bg-slate-900 border-2 border-cyan-500 flex items-center justify-center text-xs text-cyan-400 shadow-lg">
            <i class="fas ${icon}"></i>
          </div>
          <div class="bg-slate-800/60 p-3.5 rounded-lg border border-slate-700/60 hover:border-cyan-500/40 transition-colors">
            <div class="flex justify-between items-center mb-1">
              <span class="text-xs font-semibold px-2 py-0.5 rounded border ${badgeClass}">${title}</span>
              <span class="text-xs text-slate-400"><i class="far fa-clock mr-1"></i>${dateStr}</span>
            </div>
            <p class="text-sm font-medium text-slate-200 mt-1">Diapositiva #${act.slide_index}</p>
            ${detailsText ? `<div class="mt-2 text-xs text-slate-300 font-mono bg-slate-900/80 p-2 rounded border border-slate-800 truncate">${detailsText}</div>` : ''}
          </div>
        </div>
      `;
    });

    html += '</div>';
    modalBody.innerHTML = html;
  }

  return {
    logEvent,
    fetchSummary,
    renderTraceabilityModal
  };
})();
