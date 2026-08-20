-- Database Schema for Curso IA Impresión y Empaques
-- Target DB: PostgreSQL

CREATE TABLE IF NOT EXISTS students (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    full_name VARCHAR(255),
    company VARCHAR(255),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS activity_logs (
    id SERIAL PRIMARY KEY,
    student_email VARCHAR(255) NOT NULL,
    module_id INT DEFAULT 1,
    activity_type VARCHAR(100) NOT NULL,
    slide_index INT DEFAULT 1,
    details JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS module_progress (
    id SERIAL PRIMARY KEY,
    student_email VARCHAR(255) NOT NULL,
    module_id INT DEFAULT 1,
    progress_pct INT DEFAULT 0,
    completed_slides JSONB DEFAULT '[]',
    status VARCHAR(50) DEFAULT 'in_progress',
    last_accessed TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(student_email, module_id)
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_activity_logs_email ON activity_logs(student_email);
CREATE INDEX IF NOT EXISTS idx_activity_logs_module ON activity_logs(module_id);
CREATE INDEX IF NOT EXISTS idx_module_progress_email ON module_progress(student_email);
