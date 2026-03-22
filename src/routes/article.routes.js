// src/routes/article.routes.js
// Définition des routes Express pour les articles

const express = require('express');
const router  = express.Router();

const {
  getAllArticles,
  searchArticles,
  getArticleById,
  createArticle,
  updateArticle,
  deleteArticle,
} = require('../controllers/article.controller');

// /search DOIT être déclaré avant /:id sinon Express interprète "search" comme un ID
router.get('/search', searchArticles);

router.get('/',     getAllArticles);
router.get('/:id',  getArticleById);
router.post('/',    createArticle);
router.put('/:id',  updateArticle);
router.delete('/:id', deleteArticle);

module.exports = router;
