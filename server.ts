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
const HOST = '0.0.0.0';

const ADMIN_EMAIL = 'ronak.desai@yerthmotors.com';
const ADMIN_PASSWORD = 'Yerth123#';

type Submission = {
  id: number;
  full_name: string;
  organisation: string;
  email: string;
  contact_number: string;
  interests: string;
  message: string;
  privacy_accepted: boolean;
  contact_consent: boolean;
  submitted_at: string;
};

let db: { query: (sql: string, params?: any[]) => Promise<any> } | null = null;
let useJsonStorage = false;
const jsonStoragePath = path.join(__dirname, 'submissions.json');

async function initDb() {
  const dbUrl = process.env.DATABASE_URL || '';
  const isHeliumDb = dbUrl.includes('@helium');
  const canUsePostgres = dbUrl && !(IS_PROD && isHeliumDb);

  if (canUsePostgres) {
    try {
      const pool = new pg.Pool({
        connectionString: dbUrl,
        connectionTimeoutMillis: 5000,
      });
      await pool.query('SELECT 1');
      db = {
        query: (sql: string, params?: any[]) => pool.query(sql, params)
      };
      console.log('Connected to PostgreSQL.');
      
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
      return;
    } catch (err) {
      console.log('PostgreSQL unavailable, falling back to JSON storage.');
    }
  }
  
  useJsonStorage = true;
  if (!fs.existsSync(jsonStoragePath)) {
    fs.writeFileSync(jsonStoragePath, JSON.stringify({ submissions: [], nextId: 1 }));
  }
  console.log('Using JSON file storage at ' + jsonStoragePath);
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

async function saveSubmission(data: Omit<Submission, 'id' | 'submitted_at'>): Promise<number> {
  const submission: Submission = {
    id: 0,
    ...data,
    submitted_at: new Date().toISOString()
  };

  if (useJsonStorage) {
    const storage = JSON.parse(fs.readFileSync(jsonStoragePath, 'utf8'));
    submission.id = storage.nextId++;
    storage.submissions.push(submission);
    fs.writeFileSync(jsonStoragePath, JSON.stringify(storage, null, 2));
    return submission.id;
  } else {
    const result = await db!.query(
      `INSERT INTO submissions (full_name, organisation, email, contact_number, interests, message, privacy_accepted, contact_consent)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING id`,
      [data.full_name, data.organisation, data.email, data.contact_number, data.interests, data.message,
       data.privacy_accepted, data.contact_consent]
    );
    return result.rows[0].id;
  }
}

async function getSubmissions(): Promise<Submission[]> {
  if (useJsonStorage) {
    const storage = JSON.parse(fs.readFileSync(jsonStoragePath, 'utf8'));
    return storage.submissions.sort((a: Submission, b: Submission) => 
      new Date(b.submitted_at).getTime() - new Date(a.submitted_at).getTime()
    );
  } else {
    const result = await db!.query('SELECT * FROM submissions ORDER BY submitted_at DESC');
    return result.rows;
  }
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
    const id = await saveSubmission({
      full_name,
      organisation: organisation || '',
      email,
      contact_number: contact_number || '',
      interests: interestsStr,
      message,
      privacy_accepted: !!privacy_accepted,
      contact_consent: !!contact_consent
    });
    res.json({ success: true, id });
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
    const rows = await getSubmissions();
    res.json(rows);
  } catch (err) {
    console.error('Error fetching submissions:', err);
    res.status(500).json({ error: 'Database error' });
  }
});

app.get('/api/admin/submissions/csv', requireAuth, async (req, res) => {
  try {
    const rows = await getSubmissions();
    const headers = ['ID', 'Full Name', 'Organisation', 'Email', 'Contact Number', 'Interests', 'Message', 'Privacy Accepted', 'Contact Consent', 'Submitted At'];
    const escape = (v: unknown) => {
      const s = String(v ?? '');
      return `"${s.replace(/"/g, '""')}"`;
    };
    const lines = [
      headers.join(','),
      ...rows.map((r: Submission) => [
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
  console.error('Failed to initialise:', err);
  process.exit(1);
});
