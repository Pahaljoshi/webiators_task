const Product = require('../models/product.model');

const getAllProducts = async (req, res, next) => {
  try {
    const { keyword, category, minPrice, maxPrice, page = 1, limit = 10 } = req.query;
    const offset = (page - 1) * limit;

    const result = await Product.findAll({
      keyword,
      category,
      minPrice: minPrice ? parseFloat(minPrice) : 0,
      maxPrice: maxPrice ? parseFloat(maxPrice) : 999999,
      limit,
      offset
    });

    res.json({
      products: result.products,
      page: parseInt(page),
      pages: Math.ceil(result.total / limit),
      total: result.total
    });
  } catch (error) {
    next(error);
  }
};

const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }
    res.json(product);
  } catch (error) {
    next(error);
  }
};

const createProduct = async (req, res, next) => {
  try {
    const insertId = await Product.create(req.body);
    res.status(201).json({ message: 'Product created', id: insertId });
  } catch (error) {
    next(error);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const affectedRows = await Product.update(req.params.id, req.body);
    if (affectedRows === 0) {
      res.status(404);
      throw new Error('Product not found');
    }
    res.json({ message: 'Product updated' });
  } catch (error) {
    next(error);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const affectedRows = await Product.delete(req.params.id);
    if (affectedRows === 0) {
      res.status(404);
      throw new Error('Product not found');
    }
    res.json({ message: 'Product deleted' });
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
