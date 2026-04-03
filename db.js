const Database = require("better-sqlite3");
const db = new Database("./receitas.db");

db.prepare(`CREATE TABLE IF NOT EXISTS receitas (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  ingredientes TEXT NOT NULL,
  tempo_preparo TEXT,
  modo_preparo TEXT,
  imagem_url TEXT
)`).run();


module.exports = db;