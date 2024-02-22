const mapStatusHTTP = require('../mapStatusHTTP');
const { productService } = require('../services');

const getDrivers = async (_req, res) => {
  const { status, data } = await productService.getProducts();
  return res.status(mapStatusHTTP(status)).json(data);
};

module.exports = {
  getDrivers,
};