const route = require('express').Router();
const { salesProductsController } = require('../controllers');

route.get('/', salesProductsController.getSalesProducts);
route.get('/:saleId', salesProductsController.getSaleProductsById);
route.post('/', salesProductsController.postNewSale);

module.exports = route;