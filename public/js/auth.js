/**
 * Módulo de Autenticación de Estudiantes por Correo Electrónico
 * Plataforma IA en Impresión y Empaques
 */

window.AppAuth = (function () {
  const STORAGE_KEY = 'curso_empaques_student';

  let currentStudent = null;

  function init() {
    // Check existing stored session
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        currentStudent = JSON.parse(stored);
        updateUserUI();
      } catch (e) {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }

  function getStudent() {
    return currentStudent;
  }

  function isLoggedIn() {
    return !!currentStudent && !!currentStudent.email;
  }

  async function login(email, fullName = '', company = '') {
    if (!email || !email.includes('@')) {
      throw new Error('Por favor ingresa un correo electrónico válido.');
    }

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, fullName, company })
      });

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || 'Error al iniciar sesión.');
      }

      currentStudent = data.user;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(currentStudent));
      updateUserUI();

      // Trigger tracking event for login
      if (window.AppTracker) {
        window.AppTracker.logEvent('login', 1, { email: currentStudent.email, action: 'User logged in' });
      }

      return currentStudent;
    } catch (err) {
      console.error('Login error:', err);
      throw err;
    }
  }

  function logout() {
    localStorage.removeItem(STORAGE_KEY);
    currentStudent = null;
    updateUserUI();
    window.location.reload();
  }

  function updateUserUI() {
    const loginBtn = document.getElementById('nav-login-btn');
    const userBadge = document.getElementById('nav-user-badge');
    const userEmailElem = document.getElementById('user-display-email');
    const startCourseCta = document.getElementById('hero-cta-btn');

    if (isLoggedIn()) {
      if (loginBtn) loginBtn.classList.add('hidden');
      if (userBadge) userBadge.classList.remove('hidden');
      if (userEmailElem) userEmailElem.textContent = currentStudent.email;
      if (startCourseCta) {
        startCourseCta.innerHTML = '<i class="fas fa-play mr-2"></i> Continuar Módulo 1';
      }
    } else {
      if (loginBtn) loginBtn.classList.remove('hidden');
      if (userBadge) userBadge.classList.add('hidden');
      if (startCourseCta) {
        startCourseCta.innerHTML = '<i class="fas fa-rocket mr-2"></i> Iniciar Módulo 1 (Ingreso Gratuito)';
      }
    }
  }

  return {
    init,
    getStudent,
    isLoggedIn,
    login,
    logout
  };
})();
