const route = require('express').Router();
const { salesProductsController } = require('../controllers');
const validateProductId = require('../middlewares/validateProductId');
const validateQuantity = require('../middlewares/validateQuantity');

route.get('/', salesProductsController.getSalesProducts);
route.get('/:saleId', salesProductsController.getSaleProductsById);
route.post('/', validateProductId, validateQuantity, salesProductsController.postNewSale);
route.delete('/:saleId', salesProductsController.deleteSale);

module.exports = route;