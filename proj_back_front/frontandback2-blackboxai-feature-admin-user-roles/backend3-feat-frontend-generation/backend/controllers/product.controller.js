const Product = require("../models/product.model");

// Create Product
exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, category, stock } = req.body;
    const sizes = Array.isArray(req.body.sizes) ? req.body.sizes : req.body['sizes[]'] || [];
    const colors = Array.isArray(req.body.colors) ? req.body.colors : req.body['colors[]'] || [];

    console.log('Received file:', req.file ? req.file.filename : 'No file');
    console.log('Received body:', req.body);
    console.log('Parsed sizes:', sizes);
    console.log('Parsed colors:', colors);

    const product = await Product.create({
      name,
      description,
      price,
      category,
      sizes,
      colors,
      stock,
      imageUrl: req.file ? `/uploads/${req.file.filename}` : req.body.imageUrl || null,
    });

    console.log('Product created:', product);
    res.status(201).json(product);
  } catch (err) {
    console.error('Error creating product:', err);
    res.status(400).json({ error: err.message });
  }
};

// Get all Products
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get Product by ID
exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update Product
exports.updateProduct = async (req, res) => {
  try {
    const { name, description, price, category, stock } = req.body;
    const sizes = Array.isArray(req.body.sizes) ? req.body.sizes : req.body['sizes[]'] || [];
    const colors = Array.isArray(req.body.colors) ? req.body.colors : req.body['colors[]'] || [];

    console.log('Update - Received file:', req.file ? req.file.filename : 'No file');
    console.log('Update - Received body:', req.body);
    console.log('Update - Parsed sizes:', sizes);
    console.log('Update - Parsed colors:', colors);

    const updatedData = {
      name,
      description,
      price,
      category,
      sizes,
      colors,
      stock,
    };

    // لو رفع صورة جديدة نخزنها
    if (req.file) {
      updatedData.imageUrl = `/uploads/${req.file.filename}`;
    } else if (req.body.imageUrl) {
      updatedData.imageUrl = req.body.imageUrl;
    }

    const product = await Product.findByIdAndUpdate(req.params.id, updatedData, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    console.log('Product updated:', product);
    res.json(product);
  } catch (err) {
    console.error('Error updating product:', err);
    res.status(400).json({ error: err.message });
  }
};

// Delete Product
exports.deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
