
const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  titre: {
    type: String,
    required: true,
    trim: true
  },

  auteur: {
    type: String,
    required: true,
    trim: true
  },

  categorie: {
    type: String,
    required: true
  },

  prix: {
    type: Number,
    required: true,
    min: 0
  },

  disponible: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Book', bookSchema);
