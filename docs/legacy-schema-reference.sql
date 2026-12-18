-- 11HOPES inquiry storage schema (SQLite)
CREATE TABLE IF NOT EXISTS inquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  service TEXT,
  budget TEXT,
  contact_method TEXT,
  preferred_time TEXT,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'New',
  internal_notes TEXT
);
CREATE INDEX IF NOT EXISTS idx_inquiries_created_at ON inquiries(created_at);
CREATE INDEX IF NOT EXISTS idx_inquiries_service ON inquiries(service);
CREATE INDEX IF NOT EXISTS idx_inquiries_status ON inquiries(status);
