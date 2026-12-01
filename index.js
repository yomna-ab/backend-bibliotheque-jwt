
require('dotenv').config();
const authRoutes = require('./Routes/auth.routes');
const bookRoutes = require('./Routes/book.routes');
const express = require('express');
const connectDB = require('./db/connect');

const app = express();

// Permet de recevoir les données JSON
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/books', bookRoutes);
// Route d'accueil pour tester l'API
app.get('/', (req, res) => {
  res.json({
    message: 'API Bibliothèque en marche !'
  });
});

// Port du serveur
const PORT = process.env.PORT || 3000;

// Connexion à MongoDB puis démarrage du serveur
const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Serveur démarré sur http://localhost:${PORT}`);
  });
};

startServer();
