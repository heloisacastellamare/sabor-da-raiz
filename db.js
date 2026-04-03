const Database = require("better-sqlite3");
const path = require("path");
const dbPath = path.join(__dirname, "receitas.db");
const db = new Database(dbPath);

db.prepare(`CREATE TABLE IF NOT EXISTS receitas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  ingredientes TEXT NOT NULL,
  tempo_preparo TEXT,
  modo_preparo TEXT,
  imagem_url TEXT
)`).run();


module.exports = db;