require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/Shoecart';

mongoose
  .connect(MONGODB_URI)
  .then(async () => {
    console.log('✅ MongoDB connected successfully');

  
    try {
      const Product = require('./models/Product');
      const count = await Product.countDocuments();
      if (count === 0) {
        await Product.insertMany([
          {
            name: 'Neon Red Pulse',
            brand: 'AURA',
            category: 'Aura Performance',
            price: '$240.00',
            image: '',
            images: [],
            isLimited: true,
            description:
              'Designed for high-impact urban environments. The Neon Red Pulse features a lightweight mesh upper reinforced with synthetic overlays for breathability and support. Perfect for night runs with high-visibility accents.',
            sizes: ['7', '8', '9', '10', '11', '12'],
          },
          {
            name: 'Ghost Shell V2',
            brand: 'SUMMIT',
            category: 'Summit Tech',
            price: '$310.00',
            image: '',
            images: [],
            isLimited: false,
            description:
              'The Ghost Shell V2 offers unparalleled comfort with its chunky, advanced cushioning system. Clean aesthetic designed for all-day wear and performance in extreme conditions.',
            sizes: ['8', '9', '10', '11', '12'],
          },
          {
            name: 'Noir Velocity',
            brand: 'APEX',
            category: 'Apex Dominance',
            price: '$195.00',
            image: '',
            images: [],
            isLimited: false,
            description:
              'Sleek, minimalist, and built for speed. The Noir Velocity is the daily trainer for runners who demand continuous responsiveness and durability across rough terrains.',
            sizes: ['7', '8', '8.5', '9', '10', '11.5'],
          },
        ]);
        console.log('🌱 Initial products seeded');
      }
    } catch (seedErr) {
      console.error('Seeding error:', seedErr.message);
    }

    app.listen(PORT, () => {
      console.log(`🚀 Server running → http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  });
