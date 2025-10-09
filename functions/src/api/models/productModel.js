const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  productName: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  category: {
    type: String,
    required: true,
  },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true,
  },
  imageUrl: {
    type: String,
  },
  description: {
    type: String,
  },
  status: {
    type: String,
    default: 'active',
  },
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
