
const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
  try {
    // Récupérer le token envoyé dans le header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        message: 'Accès refusé : token manquant'
      });
    }

    const token = authHeader.split(' ')[1];

    // Vérifier le token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decoded;

    // Autoriser le passage vers la route
    next();

  } catch (error) {
    return res.status(401).json({
      message: 'Token invalide ou expiré'
    });
  }
};

module.exports = verifyToken;
