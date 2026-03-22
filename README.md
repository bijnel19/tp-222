# Blog API — INF222 EC1 TAF1

API RESTful pour la gestion d'articles de blog.  
**Stack** : Node.js · Express · SQLite · Swagger UI

---

## Structure du projet

```
blog-api/
├── config/
│   └── database.js              # Connexion & init SQLite
├── src/
│   ├── models/
│   │   └── article.model.js     # Requêtes SQL (couche données)
│   ├── controllers/
│   │   └── article.controller.js # Logique métier + validation
│   ├── routes/
│   │   └── article.routes.js    # Routes Express
│   ├── swagger.yaml             # Documentation OpenAPI 3.0
│   └── app.js                   # Point d'entrée
├── data/blog.db                 # SQLite (créé automatiquement)
├── .gitignore
├── package.json
└── README.md
```

---

## Installation

```bash
# 1. Cloner le dépôt
git clone https://github.com/VOTRE_USERNAME/blog-api.git
cd blog-api

# 2. Installer les dépendances
npm install

# 3. Démarrer le serveur
npm start          # production
npm run dev        # développement (nodemon)
```

Serveur disponible sur **http://localhost:3000**  
Documentation Swagger : **http://localhost:3000/api-docs**

---

## Endpoints

| Méthode | URL | Description |
|---------|-----|-------------|
| GET | `/api/articles` | Lister tous les articles |
| GET | `/api/articles?categorie=Tech` | Filtrer par catégorie |
| GET | `/api/articles?auteur=Alice` | Filtrer par auteur |
| GET | `/api/articles?date=2026-03-22` | Filtrer par date |
| GET | `/api/articles/search?query=js` | Rechercher dans titre/contenu |
| GET | `/api/articles/:id` | Récupérer un article |
| POST | `/api/articles` | Créer un article |
| PUT | `/api/articles/:id` | Modifier un article |
| DELETE | `/api/articles/:id` | Supprimer un article |

---

## Exemples d'utilisation

### Créer un article
```bash
curl -X POST http://localhost:3000/api/articles \
  -H "Content-Type: application/json" \
  -d '{
    "titre": "Introduction a Node.js",
    "contenu": "Node.js est un environnement d execution JavaScript cote serveur.",
    "auteur": "Alice Dupont",
    "categorie": "Tech",
    "tags": ["nodejs", "javascript", "backend"]
  }'
```

### Lister tous les articles
```bash
curl http://localhost:3000/api/articles
```

### Filtrer par catégorie et date
```bash
curl "http://localhost:3000/api/articles?categorie=Tech&date=2026-03-22"
```

### Rechercher
```bash
curl "http://localhost:3000/api/articles/search?query=javascript"
```

### Modifier un article
```bash
curl -X PUT http://localhost:3000/api/articles/1 \
  -H "Content-Type: application/json" \
  -d '{"titre": "Node.js - Guide complet", "categorie": "Backend"}'
```

### Supprimer un article
```bash
curl -X DELETE http://localhost:3000/api/articles/1
```

---

## Codes HTTP

| Code | Signification | Usage |
|------|--------------|-------|
| 200 | OK | Lecture, modification, suppression réussies |
| 201 | Created | Article créé avec succès |
| 400 | Bad Request | Champ manquant ou type invalide |
| 404 | Not Found | Article introuvable par ID |
| 500 | Internal Server Error | Erreur inattendue côté serveur |

---

## Technologies

| Package | Rôle |
|---------|------|
| express | Framework HTTP |
| better-sqlite3 | Base de données SQLite |
| swagger-ui-express | Interface Swagger/OpenAPI |
| yamljs | Lecture du fichier swagger.yaml |
| cors | Cross-Origin Resource Sharing |
| nodemon | Rechargement auto en développement |
