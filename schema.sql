
-- ENUM TYPES
CREATE TYPE role_enum AS ENUM ('RT', 'RW', 'OPERATOR', 'ADMIN');
CREATE TYPE status_enum AS ENUM ('PENDING_TTD_RW', 'VERIFIED');

-- TABLE RW
CREATE TABLE rw (
    id SERIAL PRIMARY KEY,
    nama_rw VARCHAR(50) NOT NULL
);

-- TABLE RT
CREATE TABLE rt (
    id SERIAL PRIMARY KEY,
    nama_rt VARCHAR(50) NOT NULL,
    rw_id INTEGER REFERENCES rw(id) ON DELETE CASCADE
);

-- TABLE USERS
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password TEXT NOT NULL,
    role role_enum NOT NULL,
    rt_id INTEGER NULL REFERENCES rt(id),
    rw_id INTEGER REFERENCES rw(id),
    created_at TIMESTAMP DEFAULT NOW()
);

-- TABLE SURAT_PENGANTAR
CREATE TABLE surat_pengantar (
    id SERIAL PRIMARY KEY,
    nomor_surat VARCHAR(100) NOT NULL,
    judul_surat VARCHAR(200) NOT NULL,
    keterangan TEXT,
    file_path TEXT,
    status status_enum DEFAULT 'PENDING_TTD_RW',
    rt_id INTEGER REFERENCES rt(id) ON DELETE CASCADE,
    rw_id INTEGER REFERENCES rw(id) ON DELETE CASCADE,
    tanggal_verifikasi TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT NOW()
);

-- INDEXES
CREATE INDEX idx_nomor_surat ON surat_pengantar(nomor_surat);
CREATE INDEX idx_status_surat ON surat_pengantar(status);

-- SEED DATA (Optional for testing)
INSERT INTO rw (nama_rw) VALUES ('RW 01'), ('RW 02');
INSERT INTO rt (nama_rt, rw_id) VALUES ('RT 01', 1), ('RT 02', 1), ('RT 01', 2);
