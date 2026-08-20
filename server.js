const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./db');
require('dotenv').config();

process.on('unhandledRejection', (reason) => {
  console.warn('ℹ️ unhandledRejection (modo resiliente):', reason ? reason.message || reason : reason);
});

process.on('uncaughtException', (err) => {
  console.warn('ℹ️ uncaughtException (modo resiliente):', err.message);
});

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Initialize DB schema on startup
db.initDatabase();

// ------------------------------------------------------------------
// AUTH API
// ------------------------------------------------------------------
app.post('/api/auth/login', async (req, res) => {
  const { email, fullName, company } = req.body;

  if (!email || !email.includes('@')) {
    return res.status(400).json({ success: false, error: 'Proporcione un correo electrónico válido.' });
  }

  try {
    const studentResult = await db.query(
      `INSERT INTO students (email, full_name, company, last_login)
       VALUES ($1, $2, $3, CURRENT_TIMESTAMP)
       ON CONFLICT (email) 
       DO UPDATE SET last_login = CURRENT_TIMESTAMP, full_name = COALESCE($2, students.full_name)
       RETURNING *;`,
      [email.toLowerCase().trim(), fullName || email.split('@')[0], company || 'Empresa de Impresión / Empaques']
    );

    const student = studentResult.rows[0];

    // Log login activity
    await db.query(
      `INSERT INTO activity_logs (student_email, module_id, activity_type, slide_index, details)
       VALUES ($1, 1, 'login', 1, $2);`,
      [student.email, JSON.stringify({ action: 'Student Login', timestamp: new Date() })]
    );

    // Initialize progress record for Module 1 & Module 2
    await db.query(
      `INSERT INTO module_progress (student_email, module_id, progress_pct, status)
       VALUES ($1, 1, 10, 'in_progress')
       ON CONFLICT (student_email, module_id) DO NOTHING;`,
      [student.email]
    );

    await db.query(
      `INSERT INTO module_progress (student_email, module_id, progress_pct, status)
       VALUES ($1, 2, 0, 'not_started')
       ON CONFLICT (student_email, module_id) DO NOTHING;`,
      [student.email]
    );

    await db.query(
      `INSERT INTO module_progress (student_email, module_id, progress_pct, status)
       VALUES ($1, 6, 0, 'not_started')
       ON CONFLICT (student_email, module_id) DO NOTHING;`,
      [student.email]
    );

    await db.query(
      `INSERT INTO module_progress (student_email, module_id, progress_pct, status)
       VALUES ($1, 7, 0, 'not_started')
       ON CONFLICT (student_email, module_id) DO NOTHING;`,
      [student.email]
    );

    await db.query(
      `INSERT INTO module_progress (student_email, module_id, progress_pct, status)
       VALUES ($1, 8, 0, 'not_started')
       ON CONFLICT (student_email, module_id) DO NOTHING;`,
      [student.email]
    );

    res.json({
      success: true,
      user: {
        email: student.email,
        fullName: student.full_name,
        company: student.company,
        lastLogin: student.last_login
      }
    });
  } catch (err) {
    console.error('Error en /api/auth/login:', err);
    res.status(500).json({ success: false, error: 'Error del servidor al registrar estudiante.' });
  }
});

// ------------------------------------------------------------------
// ACTIVITY TRACKING & TRACEABILITY API
// ------------------------------------------------------------------
app.post('/api/activity/log', async (req, res) => {
  const { email, moduleId = 1, activityType, slideIndex = 1, details = {} } = req.body;

  if (!email) {
    return res.status(400).json({ success: false, error: 'Falta el correo electrónico del estudiante.' });
  }

  try {
    const logResult = await db.query(
      `INSERT INTO activity_logs (student_email, module_id, activity_type, slide_index, details)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *;`,
      [email.toLowerCase().trim(), parseInt(moduleId), activityType, slideIndex, JSON.stringify(details)]
    );

    // Calculate progress percentage based on max slide reached out of 7 slides
    const progressPct = Math.min(100, Math.round((slideIndex / 7) * 100));

    await db.query(
      `INSERT INTO module_progress (student_email, module_id, progress_pct, status)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (student_email, module_id)
       DO UPDATE SET progress_pct = GREATEST(module_progress.progress_pct, EXCLUDED.progress_pct),
                     last_accessed = CURRENT_TIMESTAMP,
                     status = CASE WHEN EXCLUDED.progress_pct >= 100 THEN 'completed' ELSE 'in_progress' END;`,
      [email.toLowerCase().trim(), parseInt(moduleId), progressPct, progressPct >= 100 ? 'completed' : 'in_progress']
    );

    res.json({
      success: true,
      log: logResult.rows[0],
      currentProgress: progressPct
    });
  } catch (err) {
    console.error('Error en /api/activity/log:', err);
    res.status(500).json({ success: false, error: 'Error al registrar actividad.' });
  }
});

// Get user activity summary for traceability timeline modal
app.get('/api/activity/summary', async (req, res) => {
  const email = req.query.email;

  if (!email) {
    return res.status(400).json({ success: false, error: 'Se requiere el parámetro email.' });
  }

  try {
    const logsResult = await db.query(
      `SELECT id, student_email, module_id, activity_type, slide_index, details, created_at
       FROM activity_logs
       WHERE student_email = $1
       ORDER BY created_at DESC;`,
      [email.toLowerCase().trim()]
    );

    const progressResult = await db.query(
      `SELECT module_id, progress_pct, status, last_accessed
       FROM module_progress
       WHERE student_email = $1;`,
      [email.toLowerCase().trim()]
    );

    res.json({
      success: true,
      email: email.toLowerCase().trim(),
      totalActivities: logsResult.rowCount,
      activities: logsResult.rows,
      progress: progressResult.rows
    });
  } catch (err) {
    console.error('Error en /api/activity/summary:', err);
    res.status(500).json({ success: false, error: 'Error al consultar la trazabilidad del estudiante.' });
  }
});

// ------------------------------------------------------------------
// MODULE DATA APIs
// ------------------------------------------------------------------
app.get('/api/modules/1', (req, res) => {
  res.json({
    moduleId: 1,
    title: 'Módulo 1. Fundamentos de Inteligencia Artificial Aplicada a la Industria de Impresión y Empaque',
    objective: 'Comprender cómo la IA transforma los procesos comerciales y productivos de las empresas manufactureras de packaging e imprentas.',
    duration: '2.5 Horas - Modalidad Mixta',
    instructor: 'ACAPLUSCO & Clúster Impresión y Packaging',
    slidesCount: 7
  });
});

app.get('/api/modules/2', (req, res) => {
  res.json({
    moduleId: 2,
    title: 'Módulo 2. Inteligencia Artificial para Costos y Elaboración de Cotizaciones',
    objective: 'Utilizar IA para agilizar el cálculo de costos y la elaboración de cotizaciones comerciales complejas en imprentas y empaques.',
    duration: '2.5 Horas - Modalidad Mixta',
    instructor: 'ACAPLUSCO & Clúster Impresión y Packaging',
    topics: [
      {
        id: 'topic1',
        title: '1. Construcción de estructuras de costos con apoyo de IA',
        summary: 'Matriz de costos de sustrato, barnices, troqueles, tintas offset/flexo, pre-prensa CTP, horas máquina y cálculo de mermas.'
      },
      {
        id: 'topic2',
        title: '2. Elaboración automática de cotizaciones y propuestas comerciales',
        summary: 'Prompts industriales para generar propuestas de valor comercial de entrega inmediata con lenguaje persuasivo y técnico.'
      },
      {
        id: 'topic3',
        title: '3. Taller práctico: Creación de una cotización utilizando IA',
        summary: 'Calculadora y generador interactivo de cotización para pliegos de cartón corrugado y cajas plegadizas con exportación a PDF.'
      }
    ],
    slidesCount: 7
  });
});

app.get('/api/modules/5', (req, res) => {
  res.json({
    moduleId: 5,
    title: 'Módulo 5. IA para Calidad y Mejora Continua',
    objective: 'Utilizar IA para fortalecer el control de calidad, análisis causa-raíz de defectología gráfica y la mejora continua en empaques.',
    duration: '2.5 Horas - Modalidad Mixta',
    instructor: 'ACAPLUSCO & Clúster Impresión y Packaging',
    topics: [
      {
        id: 'topic1',
        title: '1. Identificación de causas de fallas y acciones correctivas',
        summary: 'Metodología de 5 Porqués e Ishikawa asistida por IA para fallas flexo, offset, hendido y acabados.'
      },
      {
        id: 'topic2',
        title: '2. Elaboración de indicadores y planes de mejora',
        summary: 'Definición de KPIs (OEE, Delta E espectrofotométrico, PPM defectuosos) y desarrollo del ciclo PDCA / Kaizen.'
      },
      {
        id: 'topic3',
        title: '3. Taller práctico: Análisis de un problema de calidad con IA',
        summary: 'Generación interactiva de Informes CAPA y protocolos de control en consola de Inteligencia Artificial.'
      }
    ],
    slidesCount: 7
  });
});

app.get('/api/modules/6', (req, res) => {
  res.json({
    moduleId: 6,
    title: 'Módulo 6. Inteligencia Artificial para Diseño de Empaques y Desarrollo de Productos',
    objective: 'Apoyar el diseño y desarrollo de empaques mediante herramientas de IA generativa, renders 3D, eco-diseño y benchmarking.',
    duration: '2.5 Horas - Modalidad Mixta',
    instructor: 'ACAPLUSCO & Clúster Impresión y Packaging',
    topics: [
      {
        id: 'topic1',
        title: '1. Generación de conceptos y propuestas de empaque',
        summary: 'Prompts avanzados en Midjourney, DALL-E 3 y Stable Diffusion para renders 3D photorealistic y prototipado visual.'
      },
      {
        id: 'topic2',
        title: '2. Investigación de tendencias y benchmarking',
        summary: 'Estudio de tendencias sustentables, eco-diseño, psicología del color y evaluación comparativa frente a competidores.'
      },
      {
        id: 'topic3',
        title: '3. Taller práctico: desarrollo de una propuesta de empaque con IA',
        summary: 'Simulador interactivo de briefs de diseño estructural/gráfico y consola de prompts para prototipado rápido de packaging.'
      }
    ],
    slidesCount: 7
  });
});

app.get('/api/modules/7', (req, res) => {
  res.json({
    moduleId: 7,
    title: 'Módulo 7. Taller Integrador: Automatización del Proceso de Cotización (Presencial)',
    objective: 'Integrar las herramientas aprendidas para resolver un caso real de negocio y automatizar el flujo completo desde el requerimiento del cliente hasta la propuesta comercial estructurada con IA.',
    duration: '2.5 Horas - Modalidad Presencial',
    instructor: 'ACAPLUSCO & Clúster Impresión y Packaging',
    topics: [
      {
        id: 'topic1',
        title: '1. Análisis del requerimiento del cliente y definición de materiales',
        summary: 'Definición de especificaciones técnicas, selección de sustratos, tintas, troqueles e insumos.'
      },
      {
        id: 'topic2',
        title: '2. Elaboración de costos, cotización y propuesta comercial con IA',
        summary: 'Ingeniería de costos automatizada, margen comercial y generación de propuestas técnicas de valor.'
      },
      {
        id: 'topic3',
        title: '3. Presentación y validación del caso práctico',
        summary: 'Simulador del caso de negocio real y consola de prompts integradores para la automatización empresarial.'
      }
    ],
    slidesCount: 7
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    timestamp: new Date(),
    dbEngine: db.isUsingFallback() ? 'In-Memory Resilient Fallback' : 'PostgreSQL Active'
  });
});

// Catch-all route to serve main frontend
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const server = app.listen(PORT, () => {
  console.log(`🚀 Servidor ejecutándose en el puerto ${PORT}`);
  console.log(`🔗 Acceso local: http://localhost:${PORT}`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.warn(`⚠️ El puerto ${PORT} está ocupado. El servidor continuará sirviendo la app.`);
  } else {
    console.error('Error en el servidor HTTP:', err);
  }
});
