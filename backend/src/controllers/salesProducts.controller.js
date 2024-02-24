const { salesProductsService } = require('../services');
const mapStatusHTTP = require('../utils/mapStatusHTTP');

const getSaleProducts = async (_req, res) => {
  const { status, data } = await salesProductsService.getSaleProducts();
  res.status(mapStatusHTTP(status)).json(data);
};

module.exports = {
  getSaleProducts,
};