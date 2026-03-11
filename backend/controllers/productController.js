const { Product } = require('../models');

// GET /products
const getAllProducts = async (req, res, next) => {
  try {
    const products = await Product.findAll();
    res.json(products);
  } catch (error) {
    next(error);
  }
};

// GET /products/:id
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (error) {
    next(error);
  }
};

// POST /products
const createProduct = async (req, res, next) => {
  try {
    const { product_name, quantity, price, category } = req.body;
    // Basic validation
    if (!product_name || quantity === undefined || price === undefined) {
      return res.status(400).json({ error: 'Missing required fields' });
    }
    const product = await Product.create({ product_name, quantity, price, category });
    res.status(201).json(product);
  } catch (error) {
    next(error);
  }
};

// PUT /products/:id
const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    
    await product.update(req.body);
    res.json(product);
  } catch (error) {
    next(error);
  }
};

// DELETE /products/:id
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByPk(req.params.id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    
    await product.destroy();
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
