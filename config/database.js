// config/database.js
// Connexion et initialisation de la base de données SQLite

const Database = require('better-sqlite3');
const path = require('path');
const fs = require('fs');

const DATA_DIR = path.join(__dirname, '../data');
const DB_PATH  = path.join(DATA_DIR, 'blog.db');

// Créer le dossier data/ s'il n'existe pas encore
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const db = new Database(DB_PATH);

// Activer WAL pour de meilleures performances et les clés étrangères
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Création de la table articles si elle n'existe pas
db.exec(`
  CREATE TABLE IF NOT EXISTS articles (
    id        INTEGER PRIMARY KEY AUTOINCREMENT,
    titre     TEXT    NOT NULL,
    contenu   TEXT    NOT NULL,
    auteur    TEXT    NOT NULL,
    categorie TEXT    NOT NULL DEFAULT 'General',
    tags      TEXT    NOT NULL DEFAULT '[]',
    date      TEXT    NOT NULL DEFAULT (datetime('now'))
  );
`);

console.log('[DB] Base de données SQLite initialisée :', DB_PATH);

module.exports = db;
