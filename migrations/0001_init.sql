-- PPAI leads + campaign events (UU PDP audit trail ready)
CREATE TABLE IF NOT EXISTS leads (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL,
  source_slug TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','verified','unsubscribed')),
  consent_version TEXT NOT NULL,
  ip_hash TEXT,
  token TEXT UNIQUE,
  token_expires_at INTEGER,
  created_at INTEGER NOT NULL DEFAULT (unixepoch()),
  confirmed_at INTEGER,
  withdrawn_at INTEGER
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_leads_email ON leads(email);
CREATE INDEX IF NOT EXISTS idx_leads_slug ON leads(source_slug);

CREATE TABLE IF NOT EXISTS events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL,
  event TEXT NOT NULL CHECK (event IN ('view','submit','download')),
  ts INTEGER NOT NULL DEFAULT (unixepoch())
);
CREATE INDEX IF NOT EXISTS idx_events_slug_event ON events(slug, event);
