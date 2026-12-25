CREATE TABLE IF NOT EXISTS pt_presets (
  id TEXT PRIMARY KEY,
  owner_user_id TEXT NOT NULL,
  label TEXT NOT NULL,
  staff INTEGER NOT NULL,
  bookings INTEGER NOT NULL,
  cycle TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_pt_presets_owner_time ON pt_presets(owner_user_id, created_at DESC);
