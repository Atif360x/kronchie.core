const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  image: {
    type: [String],
    required: true,
  },
  description: {
    type: String,
  },
  price: {
    type: [Number],
    required: true,
  },
  customization: {
    type: [String],
  },
  size: {
    type: [String],
  },
  dimensions: {
    height: {
      type: String,
    },
    width: {
      type: String,
    },
    radius: {
      type: String,
    },
  }
});

const Product = mongoose.model('Product', productSchema);
module.exports = Product;