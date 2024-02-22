const route = require('express').Router();
const { productController } = require('../controllers');

route.get('/', productController.getProducts);
route.get('/:productId', productController.getProductById);

module.exports = route;