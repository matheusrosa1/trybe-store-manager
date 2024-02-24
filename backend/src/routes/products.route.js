const route = require('express').Router();
const { productsController } = require('../controllers');

route.get('/', productsController.getProducts);
route.get('/:productId', productsController.getProductById);

module.exports = route;