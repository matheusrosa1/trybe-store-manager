const route = require('express').Router();
const { productController } = require('../controllers');

route.get('/', productController.getDrivers); // .

module.exports = route;