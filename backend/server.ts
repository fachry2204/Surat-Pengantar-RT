
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// PostgreSQL Connection
const pool = new Pool({
  host: 'garudaserver.cloud',
  database: 'gspengantar',
  user: 'gspengantar',
  password: 'Bangbens220488!',
  port: 5432,
  ssl: { rejectUnauthorized: false }
});

app.use(cors());
app.use(express.json());

// GLOBAL ERROR HANDLER
app.use((err: any, req: any, res: any, next: any) => {
  console.error(err.stack);
  res.status(500).send({ error: 'Terjadi kesalahan pada server!' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Example route structure
// app.use('/api/auth', authRoutes);
// app.use('/api/surat', suratRoutes);
// app.use('/api/master', masterRoutes);
