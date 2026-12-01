
const Book = require('../Models/book.model');

// 1. Afficher tous les livres
const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find();

    res.status(200).json(books);

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// 2. Afficher un livre par son ID
const getBookById = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        message: 'Livre introuvable'
      });
    }

    res.status(200).json(book);

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};

// 3. Ajouter un livre
const createBook = async (req, res) => {
  try {
    const book = await Book.create(req.body);

    res.status(201).json(book);

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};

// 4. Modifier un livre
const updateBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!book) {
      return res.status(404).json({
        message: 'Livre introuvable'
      });
    }

    res.status(200).json(book);

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};

// 5. Supprimer un livre
const deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return res.status(404).json({
        message: 'Livre introuvable'
      });
    }

    res.status(200).json({
      message: 'Livre supprimé avec succès'
    });

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
};

// Exporter toutes les fonctions
module.exports = {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
};
