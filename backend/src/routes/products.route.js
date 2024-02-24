const route = require('express').Router();
const { productsController } = require('../controllers');

route.get('/', productsController.getProducts);
route.get('/:productId', productsController.getProductById);
route.post('/', productsController.postNewProduct);

module.exports = route;