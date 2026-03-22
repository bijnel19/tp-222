// src/controllers/article.controller.js
// Logique métier : validation des entrées + appel au modèle + réponse HTTP

const ArticleModel = require('../models/article.model');

// ── Helpers ─────────────────────────────────────────────────────
const badRequest = (res, msg) => res.status(400).json({ success: false, message: msg });
const notFound   = (res, id)  => res.status(404).json({ success: false, message: `Article #${id} introuvable.` });
const serverErr  = (res, err) => res.status(500).json({ success: false, message: 'Erreur serveur.', error: err.message });

// ── GET /api/articles ────────────────────────────────────────────
const getAllArticles = (req, res) => {
  try {
    const { categorie, auteur, date } = req.query;
    const articles = ArticleModel.findAll({ categorie, auteur, date });
    res.status(200).json({ success: true, count: articles.length, data: articles });
  } catch (err) { serverErr(res, err); }
};

// ── GET /api/articles/search?query= ─────────────────────────────
const searchArticles = (req, res) => {
  try {
    const { query } = req.query;
    if (!query || !query.trim()) return badRequest(res, 'Le parametre "query" est requis et non vide.');
    const articles = ArticleModel.search(query.trim());
    res.status(200).json({ success: true, count: articles.length, data: articles });
  } catch (err) { serverErr(res, err); }
};

// ── GET /api/articles/:id ────────────────────────────────────────
const getArticleById = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return badRequest(res, 'L\'ID doit etre un entier valide.');
    const article = ArticleModel.findById(id);
    if (!article) return notFound(res, id);
    res.status(200).json({ success: true, data: article });
  } catch (err) { serverErr(res, err); }
};

// ── POST /api/articles ───────────────────────────────────────────
const createArticle = (req, res) => {
  try {
    const { titre, contenu, auteur, categorie, tags } = req.body;
    if (!titre   || !titre.trim())   return badRequest(res, 'Le champ "titre" est obligatoire.');
    if (!contenu || !contenu.trim()) return badRequest(res, 'Le champ "contenu" est obligatoire.');
    if (!auteur  || !auteur.trim())  return badRequest(res, 'Le champ "auteur" est obligatoire.');
    if (tags !== undefined && !Array.isArray(tags)) return badRequest(res, 'Le champ "tags" doit etre un tableau.');

    const article = ArticleModel.create({
      titre: titre.trim(), contenu, auteur: auteur.trim(), categorie, tags,
    });
    res.status(201).json({ success: true, message: 'Article cree avec succes.', data: article });
  } catch (err) { serverErr(res, err); }
};

// ── PUT /api/articles/:id ────────────────────────────────────────
const updateArticle = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return badRequest(res, 'L\'ID doit etre un entier valide.');
    const { titre, contenu, categorie, tags } = req.body;
    if (tags !== undefined && !Array.isArray(tags)) return badRequest(res, 'Le champ "tags" doit etre un tableau.');

    const article = ArticleModel.update(id, { titre, contenu, categorie, tags });
    if (!article) return notFound(res, id);
    res.status(200).json({ success: true, message: 'Article mis a jour.', data: article });
  } catch (err) { serverErr(res, err); }
};

// ── DELETE /api/articles/:id ─────────────────────────────────────
const deleteArticle = (req, res) => {
  try {
    const id = parseInt(req.params.id);
    if (isNaN(id)) return badRequest(res, 'L\'ID doit etre un entier valide.');
    const deleted = ArticleModel.delete(id);
    if (!deleted) return notFound(res, id);
    res.status(200).json({ success: true, message: `Article #${id} supprime avec succes.` });
  } catch (err) { serverErr(res, err); }
};

module.exports = { getAllArticles, searchArticles, getArticleById, createArticle, updateArticle, deleteArticle };
