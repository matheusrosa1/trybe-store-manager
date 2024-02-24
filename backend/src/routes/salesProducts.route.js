const route = require('express').Router();
const { salesProductsController } = require('../controllers');

route.get('/', salesProductsController.getSalesProducts);
route.get('/:saleId', salesProductsController.getSaleProductsById);

module.exports = route;