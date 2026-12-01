# Projet Backend REST – Gestion d'une Bibliothèque

## 1. Présentation du projet

Ce projet consiste à développer une API REST permettant de gérer une bibliothèque avec Node.js, Express.js et MongoDB.

L'application permet aux utilisateurs de créer un compte, de se connecter et de gérer les livres grâce à une authentification sécurisée par JWT.

**Sujet choisi :** Gestion d'une bibliothèque.

**Étudiant(e) :** Abdellatif Yomna

## 2. Objectifs

- Créer une API REST avec Express.js.
- Connecter l'application à MongoDB.
- Gérer les utilisateurs et l'authentification.
- Protéger les routes avec JWT.
- Réaliser les opérations CRUD sur les livres.
- Valider les données et gérer les erreurs HTTP.

## 3. Technologies utilisées

- Node.js
- Express.js
- MongoDB
- Mongoose
- bcrypt
- jsonwebtoken
- dotenv
- Postman

## 4. Structure du projet

```text
backend-bibliotheque-jwt/
├── Controllers/
│   ├── auth.controller.js
│   └── book.controller.js
├── Models/
│   ├── user.model.js
│   └── book.model.js
├── Routes/
│   ├── auth.routes.js
│   └── book.routes.js
├── Middleware/
│   └── auth.middleware.js
├── db/
│   └── connect.js
├── .env.example
├── .gitignore
├── index.js
├── package.json
└── README.md
```

## 5. Modèles de données

### Modèle User

- nom : nom de l'utilisateur.
- email : adresse email unique.
- password : mot de passe haché avec bcrypt.
- role : rôle de l'utilisateur (user ou admin).
- timestamps : dates de création et de modification.

### Modèle Book

- titre : titre du livre.
- auteur : auteur du livre.
- categorie : catégorie du livre.
- prix : prix du livre.
- disponible : disponibilité du livre.
- timestamps : dates de création et de modification.

**Relations :** Dans cette version, les modèles User et Book sont indépendants. Aucune relation directe entre les deux modèles n'est implémentée.

## 6. Fonctionnalités

### Authentification

- Inscription d'un utilisateur.
- Vérification de l'unicité de l'email.
- Validation des champs.
- Hachage du mot de passe.
- Connexion avec email et mot de passe.
- Génération d'un token JWT.
- Protection des routes avec un middleware.

### Gestion des livres (CRUD)

- Ajouter un livre.
- Afficher tous les livres.
- Afficher un livre par son identifiant.
- Modifier un livre.
- Supprimer un livre.

## 7. Liste des API

### Authentification

| Méthode | Endpoint | Accès |
|---|---|---|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |

### Gestion des livres

| Méthode | Endpoint | Accès |
|---|---|---|
| GET | /api/books | Protégé |
| GET | /api/books/:id | Protégé |
| POST | /api/books | Protégé |
| PUT | /api/books/:id | Protégé |
| DELETE | /api/books/:id | Protégé |

Toutes les routes des livres nécessitent un token JWT valide.

## 8. Exemples de requêtes

### Inscription

POST `/api/auth/register`

```json
{
  "nom": "Yomna",
  "email": "yomna@gmail.com",
  "password": "123456"
}
```

### Connexion

POST `/api/auth/login`

```json
{
  "email": "yomna@gmail.com",
  "password": "123456"
}
```

La réponse contient un token JWT.

### Ajouter un livre

POST `/api/books`

Header :

`Authorization: Bearer <token>`

Body :

```json
{
  "titre": "Le Petit Prince",
  "auteur": "Antoine de Saint-Exupéry",
  "categorie": "Roman",
  "prix": 25,
  "disponible": true
}
```

## 9. Codes de réponse HTTP

- 200 : opération réussie.
- 201 : création réussie.
- 400 : données invalides.
- 401 : authentification absente ou invalide.
- 404 : livre introuvable.
- 409 : email déjà utilisé.
- 500 : erreur serveur.

## 10. Installation et lancement

Installer les dépendances :

```bash
npm install
```

Créer un fichier `.env` à partir de `.env.example`, puis configurer les variables :

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/bibliotheque
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1h
```

Démarrer le serveur :

```bash
npm run dev
```

L'API est disponible à l'adresse :

`http://localhost:3000`

## 11. Tests avec Postman

Les tests réalisés ou prévus comprennent :

- Inscription avec des données valides.
- Refus d'un email déjà utilisé.
- Refus des données invalides.
- Connexion avec des identifiants valides.
- Refus d'un mot de passe incorrect.
- Accès avec un token valide.
- Refus d'accès sans token.
- Refus d'un token invalide.
- Ajout, consultation, modification et suppression des livres.
- Vérification d'une ressource inexistante avec une réponse 404.

## 12. Sécurité

- Les mots de passe sont hachés avec bcrypt.
- Les mots de passe ne sont jamais retournés par l'API.
- Les routes des livres sont protégées par JWT.
- Les variables confidentielles sont stockées dans `.env`.
- Le fichier `.env` est exclu de Git avec `.gitignore`.

## 13. Limites et améliorations possibles

- Ajouter une relation entre les utilisateurs et les livres.
- Ajouter une pagination.
- Ajouter une recherche par titre ou auteur.
- Ajouter des filtres par catégorie.
- Ajouter une documentation Swagger.
- Ajouter des tests automatisés.

## 14. Conclusion

Ce projet m'a permis de mettre en pratique le développement d'une API REST avec Node.js, Express.js et MongoDB, ainsi que l'authentification JWT, la sécurité des mots de passe et les opérations CRUD.
