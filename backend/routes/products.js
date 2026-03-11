const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const { checkApiKey } = require('../middleware/auth');

// Apply auth middleware to all product routes
router.use(checkApiKey);

router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);
router.post('/', productController.createProduct);
router.put('/:id', productController.updateProduct);
router.delete('/:id', productController.deleteProduct);

module.exports = router;
