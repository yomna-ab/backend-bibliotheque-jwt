
const express = require('express');
const router = express.Router();

const {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook
} = require('../Controllers/book.controller');

const verifyToken = require('../Middleware/auth.middleware');

// Toutes les routes nécessitent un token JWT valide
router.use(verifyToken);

// Routes des livres
router.get('/', getAllBooks);
router.get('/:id', getBookById);
router.post('/', createBook);
router.put('/:id', updateBook);
router.delete('/:id', deleteBook);

module.exports = router;
