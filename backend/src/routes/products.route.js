const route = require('express').Router();
const { productsController } = require('../controllers');
const validateProductsFields = require('../middlewares/validateProductsFields');

route.get('/', productsController.getProducts);
route.get('/:productId', productsController.getProductById);
route.post('/', validateProductsFields, productsController.postNewProduct);
route.put('/:productId', validateProductsFields, productsController.updateProduct);
route.delete('/:productId', productsController.deleteProduct);

module.exports = route;