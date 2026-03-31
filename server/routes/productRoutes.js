const express = require('express');
const router = express.Router();
const { createProduct, getProducts, getProductById } = require('../controllers/productController');
const upload = require('../middleware/uploadMiddleware');
// const { createProduct } = require('../controllers/ProductController');

router.post('/', upload.single('image'), createProduct);
router.get('/', getProducts);
router.get('/:id', getProductById);

module.exports = router;