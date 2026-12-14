-- Facultatif : le worker crée cette table tout seul au premier usage.
-- À exécuter une fois sur la base D1 « my-qhse-db » (console Cloudflare > D1 > Console) si vous préférez la créer vous-même.
-- Fil d'actualités publié par l'administrateur.
CREATE TABLE IF NOT EXISTS news (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  kind TEXT NOT NULL DEFAULT 'info',
  link TEXT,
  pinned INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  image TEXT,   -- photo jointe (JPEG/PNG/WebP en base64)
  visuel TEXT   -- illustration de l'application (mascotte, risques, quiz…)
);
