// src/models/article.model.js
// Couche données : toutes les requêtes SQL concernant les articles

const db = require('../../config/database');

// Convertit le champ tags (string JSON) en tableau JS
const parseTags = (row) => {
  if (!row) return null;
  try { row.tags = JSON.parse(row.tags); } catch { row.tags = []; }
  return row;
};

const ArticleModel = {

  /**
   * Récupère tous les articles avec filtres optionnels
   * @param {Object} filters - { categorie, auteur, date }
   */
  findAll({ categorie, auteur, date } = {}) {
    let sql = 'SELECT * FROM articles WHERE 1=1';
    const params = [];

    if (categorie) { sql += ' AND LOWER(categorie) = LOWER(?)'; params.push(categorie); }
    if (auteur)    { sql += ' AND LOWER(auteur) = LOWER(?)';    params.push(auteur); }
    if (date)      { sql += ' AND DATE(date) = DATE(?)';         params.push(date); }

    sql += ' ORDER BY date DESC';
    return db.prepare(sql).all(...params).map(parseTags);
  },

  /**
   * Récupère un article par son ID
   * @param {number} id
   */
  findById(id) {
    return parseTags(db.prepare('SELECT * FROM articles WHERE id = ?').get(id));
  },

  /**
   * Crée un nouvel article
   * @param {Object} data - { titre, contenu, auteur, categorie, tags }
   */
  create({ titre, contenu, auteur, categorie = 'General', tags = [] }) {
    const stmt = db.prepare(`
      INSERT INTO articles (titre, contenu, auteur, categorie, tags, date)
      VALUES (?, ?, ?, ?, ?, datetime('now'))
    `);
    const info = stmt.run(titre, contenu, auteur, categorie, JSON.stringify(tags));
    return this.findById(info.lastInsertRowid);
  },

  /**
   * Met à jour un article existant (mise à jour partielle)
   * @param {number} id
   * @param {Object} updates - { titre?, contenu?, categorie?, tags? }
   */
  update(id, { titre, contenu, categorie, tags }) {
    const existing = this.findById(id);
    if (!existing) return null;

    const updated = {
      titre:     titre     ?? existing.titre,
      contenu:   contenu   ?? existing.contenu,
      categorie: categorie ?? existing.categorie,
      tags:      tags      ?? existing.tags,
    };

    db.prepare(`
      UPDATE articles SET titre = ?, contenu = ?, categorie = ?, tags = ? WHERE id = ?
    `).run(updated.titre, updated.contenu, updated.categorie, JSON.stringify(updated.tags), id);

    return this.findById(id);
  },

  /**
   * Supprime un article par son ID
   * @param {number} id
   * @returns {boolean} true si supprimé, false sinon
   */
  delete(id) {
    const info = db.prepare('DELETE FROM articles WHERE id = ?').run(id);
    return info.changes > 0;
  },

  /**
   * Recherche dans le titre et le contenu
   * @param {string} query
   */
  search(query) {
    const like = `%${query}%`;
    return db.prepare(`
      SELECT * FROM articles
      WHERE titre LIKE ? OR contenu LIKE ?
      ORDER BY date DESC
    `).all(like, like).map(parseTags);
  },
};

module.exports = ArticleModel;
