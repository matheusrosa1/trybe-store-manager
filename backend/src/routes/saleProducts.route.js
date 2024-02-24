const route = require('express').Router();
const { saleProductsController } = require('../controllers');

route.get('/', saleProductsController.getSaleProducts);

module.exports = route;