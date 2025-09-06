const mongoose = require('mongoose');
const Product = require('../models/product.model');
const productsData = require('./products.json');

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/clothing-store', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    await Product.deleteMany({});
    console.log('Existing products removed.');

    await Product.insertMany(productsData);
    console.log('Products seeded successfully.');

    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding products:', error);
    mongoose.connection.close();
  }
}

seedProducts();
