const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { cloudinary, upload, uploadToCloudinary } = require('../config/cloudinary'); // ✅

// GET all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json({ status: 'success', data: products });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

// GET single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ status: 'error', message: 'Product not found' });
    res.status(200).json({ status: 'success', data: product });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

// POST create product with image
router.post('/', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ status: 'error', message: 'Product image is required' });
    }

    // ✅ upload buffer to Cloudinary manually
    const result = await uploadToCloudinary(req.file.buffer);

    const { name, brand, price, description, category, sizes, isLimited } = req.body;

    const product = await Product.create({
      name,
      brand,
      price,
      description,
      category,
      isLimited: isLimited === 'true',
      sizes: JSON.parse(sizes),
      image:    result.secure_url,  // ✅ real Cloudinary URL
      publicId: result.public_id,   // ✅ for deletion
    });

    res.status(201).json({ status: 'success', data: product });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

// DELETE product + Cloudinary image
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ status: 'error', message: 'Not found' });

    if (product.publicId) {
      await cloudinary.uploader.destroy(product.publicId); // ✅ delete from Cloudinary
    }

    await product.deleteOne();
    res.status(200).json({ status: 'success', message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ status: 'error', message: err.message });
  }
});

module.exports = router;