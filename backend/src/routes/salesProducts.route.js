const route = require('express').Router();
const { salesProductsController } = require('../controllers');

route.get('/', salesProductsController.getSaleProducts);

module.exports = route;