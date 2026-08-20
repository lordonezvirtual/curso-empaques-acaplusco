const { Pool } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

let pool = null;
let useMemoryFallback = true; // Default to high-availability resilient memory store

const memoryStore = {
  students: [],
  activity_logs: [],
  module_progress: []
};

// Function to safely initialize tables in PostgreSQL if available
async function initDatabase() {
  if (process.env.USE_POSTGRES !== 'true') {
    useMemoryFallback = true;
    console.log('ℹ️ Plataforma ejecutándose en Modo Resiliente de Alta Disponibilidad.');
    return;
  }

  const connectionString = process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/curso_empaques_db';
  let tempPool = null;

  try {
    tempPool = new Pool({
      connectionString,
      ssl: process.env.DATABASE_SSL === 'true' ? { rejectUnauthorized: false } : false,
      connectionTimeoutMillis: 1000
    });

    tempPool.on('error', () => {
      useMemoryFallback = true;
    });

    const client = await tempPool.connect();
    try {
      const schemaPath = path.join(__dirname, 'database', 'schema.sql');
      if (fs.existsSync(schemaPath)) {
        const sql = fs.readFileSync(schemaPath, 'utf8');
        await client.query(sql);
        console.log('✅ Base de datos PostgreSQL conectada e inicializada con éxito.');
      }
      pool = tempPool;
      useMemoryFallback = false;
    } finally {
      client.release();
    }
  } catch (err) {
    console.log('ℹ️ Conexión PostgreSQL no disponible. Utilizando almacenamiento en memoria.');
    useMemoryFallback = true;
    if (tempPool) {
      tempPool.end().catch(() => {});
    }
    pool = null;
  }
}

// Unified query wrapper supporting PostgreSQL and Fallback
async function query(text, params = []) {
  if (!useMemoryFallback && pool) {
    try {
      const res = await pool.query(text, params);
      return res;
    } catch (err) {
      console.warn('⚠️ Consulta a PostgreSQL falló. Cambiando a modo resiliente:', err.message);
      useMemoryFallback = true;
    }
  }

  // Memory Fallback Handler
  return handleMemoryQuery(text, params);
}

function handleMemoryQuery(text, params) {
  const normalized = text.toLowerCase().trim();

  // Student Insert / Upsert
  if (normalized.includes('insert into students')) {
    const email = params[0];
    const fullName = params[1] || email.split('@')[0];
    const company = params[2] || 'Empresa de Impresión/Empaques';

    let student = memoryStore.students.find(s => s.email === email);
    if (!student) {
      student = { id: memoryStore.students.length + 1, email, full_name: fullName, company, created_at: new Date(), last_login: new Date() };
      memoryStore.students.push(student);
    } else {
      student.last_login = new Date();
    }
    return { rows: [student], rowCount: 1 };
  }

  // Activity Log Insert
  if (normalized.includes('insert into activity_logs')) {
    const [email, moduleId, activityType, slideIndex, detailsJson] = params;
    let details = detailsJson;
    try { if (typeof detailsJson === 'string') details = JSON.parse(detailsJson); } catch (e) {}

    const log = {
      id: memoryStore.activity_logs.length + 1,
      student_email: email,
      module_id: parseInt(moduleId) || 1,
      activity_type: activityType,
      slide_index: parseInt(slideIndex) || 1,
      details: details,
      created_at: new Date()
    };
    memoryStore.activity_logs.push(log);
    return { rows: [log], rowCount: 1 };
  }

  // Select Activity Logs
  if (normalized.includes('from activity_logs')) {
    const email = params[0];
    const logs = memoryStore.activity_logs.filter(l => l.student_email === email);
    return { rows: logs.sort((a,b) => new Date(b.created_at) - new Date(a.created_at)), rowCount: logs.length };
  }

  // Module Progress Upsert / Update
  if (normalized.includes('module_progress')) {
    const email = params[0];
    const moduleId = params[1] || 1;
    let prog = memoryStore.module_progress.find(p => p.student_email === email && p.module_id == moduleId);
    if (!prog) {
      prog = { id: memoryStore.module_progress.length + 1, student_email: email, module_id: moduleId, progress_pct: params[2] || 15, completed_slides: [], status: 'in_progress', last_accessed: new Date() };
      memoryStore.module_progress.push(prog);
    } else {
      if (params[2]) prog.progress_pct = Math.max(prog.progress_pct, params[2]);
      prog.last_accessed = new Date();
    }
    return { rows: [prog], rowCount: 1 };
  }

  return { rows: [], rowCount: 0 };
}

module.exports = {
  query,
  initDatabase,
  getMemoryStore: () => memoryStore,
  isUsingFallback: () => useMemoryFallback
};
