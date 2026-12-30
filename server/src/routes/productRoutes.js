const app = require('express');
const router = app.Router();
const { getProducts, addProduct, getProductById, updateProduct } = require('../controllers/productController');

router.get('/', getProducts);

router.post('/addproduct', addProduct);

router.get('/:id', getProductById);

router.put('/:id', updateProduct);

module.exports = router;