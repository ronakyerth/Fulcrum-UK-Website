import express from 'express';
import pg from 'pg';
import { fileURLToPath } from 'url';
import path from 'path';
import dotenv from 'dotenv';
import fs from 'fs';

dotenv.config({ path: '.env.local' });
dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const IS_PROD = process.env.NODE_ENV === 'production';
const PORT = IS_PROD ? (parseInt(process.env.PORT || '5000')) : 3001;
const HOST = IS_PROD ? '0.0.0.0' : 'localhost';

const ADMIN_EMAIL = 'ronak.desai@yerthmotors.com';
const ADMIN_PASSWORD = 'Yerth123#';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL environment variable is not set.');
}

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS submissions (
      id SERIAL PRIMARY KEY,
      full_name TEXT NOT NULL,
      organisation TEXT,
      email TEXT NOT NULL,
      contact_number TEXT,
      interests TEXT,
      message TEXT NOT NULL,
      privacy_accepted BOOLEAN NOT NULL DEFAULT FALSE,
      contact_consent BOOLEAN NOT NULL DEFAULT FALSE,
      submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
  console.log('Database ready.');
}

const sessions = new Set<string>();

function generateToken(): string {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function requireAuth(req: express.Request, res: express.Response, next: express.NextFunction) {
  const token = req.headers['x-admin-token'] as string;
  if (!token || !sessions.has(token)) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }
  next();
}

const app = express();
app.use(express.json());

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-admin-token');
  if (req.method === 'OPTIONS') { res.sendStatus(200); return; }
  next();
});

app.post('/api/contact', async (req, res) => {
  const { full_name, organisation, email, contact_number, interests, message, privacy_accepted, contact_consent } = req.body;
  if (!full_name || !email || !message) {
    res.status(400).json({ error: 'Missing required fields' });
    return;
  }
  try {
    const interestsStr = Array.isArray(interests) ? interests.join('; ') : (interests || '');
    const result = await pool.query(
      `INSERT INTO submissions (full_name, organisation, email, contact_number, interests, message, privacy_accepted, contact_consent)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id`,
      [full_name, organisation || '', email, contact_number || '', interestsStr, message,
       !!privacy_accepted, !!contact_consent]
    );
    res.json({ success: true, id: result.rows[0].id });
  } catch (err) {
    console.error('Error saving submission:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

app.post('/api/admin/login', (req, res) => {
  const { email, password } = req.body;
  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    const token = generateToken();
    sessions.add(token);
    res.json({ success: true, token });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

app.post('/api/admin/logout', requireAuth, (req, res) => {
  const token = req.headers['x-admin-token'] as string;
  sessions.delete(token);
  res.json({ success: true });
});

app.get('/api/admin/submissions', requireAuth, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM submissions ORDER BY submitted_at DESC');
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching submissions:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

app.get('/api/admin/submissions/csv', requireAuth, async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM submissions ORDER BY submitted_at DESC');
    const rows = result.rows;
    const headers = ['ID', 'Full Name', 'Organisation', 'Email', 'Contact Number', 'Interests', 'Message', 'Privacy Accepted', 'Contact Consent', 'Submitted At'];
    const escape = (v: unknown) => {
      const s = String(v ?? '');
      return `"${s.replace(/"/g, '""')}"`;
    };
    const lines = [
      headers.join(','),
      ...rows.map((r: Record<string, unknown>) => [
        r.id, r.full_name, r.organisation, r.email, r.contact_number,
        r.interests, r.message,
        r.privacy_accepted ? 'Yes' : 'No',
        r.contact_consent ? 'Yes' : 'No',
        r.submitted_at
      ].map(escape).join(','))
    ];
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="fulcrum-submissions-${new Date().toISOString().slice(0,10)}.csv"`);
    res.send(lines.join('\n'));
  } catch (err) {
    console.error('Error generating CSV:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

if (IS_PROD) {
  const distPath = path.join(__dirname, 'dist');
  if (fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }
}

initDb().then(() => {
  app.listen(PORT, HOST, () => {
    console.log(`Server running on http://${HOST}:${PORT} [${IS_PROD ? 'production' : 'development'}]`);
  });
}).catch(err => {
  console.error('Failed to initialise database:', err);
  process.exit(1);
});
