
const User = require('../Models/user.model');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// INSCRIPTION
const register = async (req, res) => {
  try {
    const { nom, email, password } = req.body;

    // Vérifier les champs obligatoires
    if (!nom || !email || !password) {
      return res.status(400).json({
        message: 'Tous les champs sont obligatoires'
      });
    }

    // Vérifier le format de l'email
    const emailNormalise = email.trim().toLowerCase();

    const emailValide = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailNormalise);

    if (!emailValide) {
      return res.status(400).json({
        message: 'Format email invalide'
      });
    }

    // Vérifier la longueur du mot de passe
    if (password.length < 6) {
      return res.status(400).json({
        message: 'Le mot de passe doit contenir au moins 6 caractères'
      });
    }

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await User.findOne({
      email: emailNormalise
    });

    if (existingUser) {
      return res.status(409).json({
        message: 'Cet email existe déjà'
      });
    }

    // Crypter le mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Créer le nouvel utilisateur
    const user = await User.create({
      nom: nom.trim(),
      email: emailNormalise,
      password: hashedPassword
    });

    res.status(201).json({
      message: 'Inscription réussie',
      user: {
        id: user._id,
        nom: user.nom,
        email: user.email
      }
    });

  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: 'Cet email existe déjà'
      });
    }

    res.status(500).json({
      message: error.message
    });
  }
};

// CONNEXION
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Vérifier les champs obligatoires
    if (!email || !password) {
      return res.status(400).json({
        message: 'Email et mot de passe obligatoires'
      });
    }

    // Rechercher l'utilisateur
    const user = await User.findOne({
      email: email.trim().toLowerCase()
    });

    if (!user) {
      return res.status(401).json({
        message: 'Email ou mot de passe incorrect'
      });
    }

    // Vérifier le mot de passe
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({
        message: 'Email ou mot de passe incorrect'
      });
    }

    // Générer le token JWT
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );

    res.status(200).json({
      message: 'Connexion réussie',
      token
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  register,
  login
};
