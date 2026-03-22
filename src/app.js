// src/app.js
// Point d'entrée de l'application Express

const express      = require('express');
const cors         = require('cors');
const path         = require('path');
const YAML         = require('yamljs');
const swaggerUi    = require('swagger-ui-express');

const articleRoutes = require('./routes/article.routes');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middlewares globaux ──────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Documentation Swagger ────────────────────────────────────────
const swaggerDoc = YAML.load(path.join(__dirname, 'swagger.yaml'));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDoc, {
  customSiteTitle: 'Blog API - INF222',
  customCss: '.swagger-ui .topbar { background: #1a237e; }',
}));

// ── Routes de l'API ──────────────────────────────────────────────
app.use('/api/articles', articleRoutes);

// Route racine
app.get('/', (_req, res) => {
  res.json({
    message:       'Blog API - INF222 EC1 TAF1',
    version:       '1.0.0',
    documentation: `http://localhost:${PORT}/api-docs`,
    endpoints: {
      articles: `http://localhost:${PORT}/api/articles`,
      search:   `http://localhost:${PORT}/api/articles/search?query=texte`,
    },
  });
});

// ── 404 ──────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.method} ${req.originalUrl} introuvable.` });
});

// ── Gestionnaire d'erreurs global ────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error('[ERREUR]', err.stack);
  res.status(500).json({ success: false, message: 'Erreur interne du serveur.' });
});

// ── Démarrage ────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n  Blog API demarrée`);
  console.log(`  API      : http://localhost:${PORT}/api/articles`);
  console.log(`  Swagger  : http://localhost:${PORT}/api-docs\n`);
});

module.exports = app;
