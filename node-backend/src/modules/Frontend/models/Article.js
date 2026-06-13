const mongoose = require('mongoose');

const articleSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide article title'],
    },
    content: String,
    author: String,
    category: String,
    featuredImage: String,
    isPublished: {
      type: Boolean,
      default: false,
    },
    publishedDate: Date,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Article', articleSchema);
