// popmarket/server/controllers/productController.js

const Product = require('../models/Product');

// @desc    Get all products (public)
// @route   GET /api/products
// @access  Public
const getProducts = async (req, res) => {
  const products = await Product.find({});
  res.json(products);
};

// @desc    Get single product by ID (public)
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) {
    return res.json(product);
  }
  return res.status(404).json({ message: 'Product not found' });
};

// @desc    Create new product
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res) => {
  const { name, price, description, image, countInStock } = req.body;
  const product = new Product({
    name,
    price,
    description,
    image,
    countInStock,
  });
  const created = await product.save();
  res.status(201).json(created);
};

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res) => {
  const { name, price, description, image, countInStock } = req.body;
  const product = await Product.findById(req.params.id);
  if (product) {
    product.name = name;
    product.price = price;
    product.description = description;
    product.image = image;
    product.countInStock = countInStock;
    const updated = await product.save();
    return res.json(updated);
  }
  return res.status(404).json({ message: 'Product not found' });
};

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }
    await Product.deleteOne({ _id: req.params.id });
    return res.json({ message: 'Product removed' });
  } catch (error) {
    console.error('Error deleting product:', error);
    return res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

// @desc    Bulk import products from JSON/CSV
// @route   POST /api/products/import
// @access  Private/Admin
const importProducts = async (req, res) => {
  const products = req.body;
  if (!Array.isArray(products)) {
    return res.status(400).json({ message: 'Request body must be an array of products' });
  }
  try {
    const inserted = await Product.insertMany(products);
    return res.json({ message: `Imported ${inserted.length} products` });
  } catch (error) {
    console.error('Error importing products:', error);
    return res.status(500).json({ message: `Server error: ${error.message}` });
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  importProducts,
};
