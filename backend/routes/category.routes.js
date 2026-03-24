const express = require('express');
const router = express.Router();
const {
  getAllCategories,
  getCategoryById
} = require('../controllers/category.controller');

router.route('/')
  .get(getAllCategories);

router.route('/:id')
  .get(getCategoryById);

module.exports = router;
