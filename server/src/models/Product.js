const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  brand: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String },
  category: { type: String }, // running, casual, sports etc
  sizes: [Number],            // [6, 7, 8, 9, 10]
  image: { type: String },    // Cloudinary URL
  publicId: { type: String }, // Cloudinary public_id (for deletion)
  inStock: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);