const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide book title'],
    },
    author: String,
    isbn: String,
    edition: String,
    publicationDate: Date,
    category: String,
    totalCopies: {
      type: Number,
      required: true,
    },
    availableCopies: Number,
    location: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Book', bookSchema);
