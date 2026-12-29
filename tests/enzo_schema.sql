-- Dokumentation och testunderlag. Kör inte mot produktionsdatabasen.
CREATE TABLE _cf_KV ( key TEXT PRIMARY KEY, value BLOB ) WITHOUT ROWID;
CREATE TABLE memories ( id INTEGER PRIMARY KEY AUTOINCREMENT, content TEXT NOT NULL, category TEXT DEFAULT 'general', created_at DATETIME DEFAULT CURRENT_TIMESTAMP );
CREATE TABLE sqlite_sequence(name,seq);
CREATE TABLE memory_settings ( key TEXT PRIMARY KEY, value TEXT );
CREATE TABLE memories_backup_20261228( id INT, content TEXT, category TEXT, created_at NUM );
CREATE TABLE users ( id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT NOT NULL UNIQUE, password_hash TEXT NOT NULL, created_at DATETIME DEFAULT CURRENT_TIMESTAMP , password_salt TEXT);
CREATE TABLE sessions ( id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, token_hash TEXT NOT NULL UNIQUE, expires_at DATETIME NOT NULL, created_at DATETIME DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE );
CREATE INDEX idx_sessions_user_id ON sessions(user_id);
CREATE TABLE memory_settings_backup_20261228( "key" TEXT, value TEXT );
CREATE INDEX idx_sessions_token ON sessions(token_hash);
CREATE INDEX idx_sessions_expiry ON sessions(expires_at);
CREATE TABLE rate_limits (id INTEGER PRIMARY KEY AUTOINCREMENT, bucket TEXT NOT NULL, created_at INTEGER NOT NULL);
CREATE TABLE research_credit_reservations ( id INTEGER PRIMARY KEY AUTOINCREMENT, created_at INTEGER NOT NULL, credits INTEGER NOT NULL, kind TEXT NOT NULL );
CREATE INDEX research_credit_time ON research_credit_reservations(created_at);
CREATE TABLE research_cache_v1 ( cache_key TEXT PRIMARY KEY, kind TEXT NOT NULL, fetched_at INTEGER NOT NULL, payload TEXT NOT NULL );
CREATE INDEX research_cache_time_v1 ON research_cache_v1(fetched_at);
CREATE TABLE enzo_personality ( user_id INTEGER PRIMARY KEY, content TEXT NOT NULL, updated_at TEXT NOT NULL );
CREATE TABLE memory_meta_v1 (memory_id INTEGER PRIMARY KEY, kind TEXT, source TEXT, reason TEXT, created_at INTEGER, updated_at INTEGER, expires_at INTEGER);
CREATE TABLE memory_settings_v1 (id INTEGER PRIMARY KEY, auto_save INTEGER NOT NULL);
CREATE INDEX rate_limits_bucket ON rate_limits(bucket, created_at);
CREATE TABLE tasks_v1 ( id TEXT PRIMARY KEY, goal TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending', plan TEXT, result TEXT, error TEXT, created_at TEXT DEFAULT CURRENT_TIMESTAMP, updated_at TEXT DEFAULT CURRENT_TIMESTAMP );
CREATE TABLE task_steps_v1 ( id TEXT PRIMARY KEY, task_id TEXT NOT NULL, step_number INTEGER NOT NULL, instruction TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'pending', result TEXT, error TEXT, attempts INTEGER NOT NULL DEFAULT 0, created_at TEXT DEFAULT CURRENT_TIMESTAMP, updated_at TEXT DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY (task_id) REFERENCES tasks_v1(id), UNIQUE (task_id, step_number) );
CREATE TABLE task_events_v1 ( id INTEGER PRIMARY KEY AUTOINCREMENT, task_id TEXT NOT NULL, event_type TEXT NOT NULL, message TEXT NOT NULL, created_at TEXT DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY (task_id) REFERENCES tasks_v1(id) );
CREATE INDEX idx_tasks_v1_status ON tasks_v1(status);
CREATE INDEX idx_task_events_v1_task ON task_events_v1(task_id);
CREATE TABLE enzo_files_v1 ( id TEXT PRIMARY KEY, user_id INTEGER NOT NULL, name TEXT NOT NULL, name_key TEXT NOT NULL, format TEXT NOT NULL CHECK(format IN ('txt','md')), content TEXT NOT NULL, chars INTEGER NOT NULL, revision INTEGER NOT NULL DEFAULT 1, archived INTEGER NOT NULL DEFAULT 0 CHECK(archived IN (0,1)), created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, UNIQUE(user_id,name_key,format) );
CREATE TABLE IF NOT EXISTS enzo_calendar_v1 (id TEXT PRIMARY KEY, user_id INTEGER NOT NULL, title TEXT NOT NULL, kind TEXT NOT NULL CHECK(kind IN ('task','event')), day TEXT NOT NULL, time TEXT NOT NULL DEFAULT '', notes TEXT NOT NULL DEFAULT '', done INTEGER NOT NULL DEFAULT 0 CHECK(done IN (0,1)), revision INTEGER NOT NULL DEFAULT 1, created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP);



Svaret är klart
