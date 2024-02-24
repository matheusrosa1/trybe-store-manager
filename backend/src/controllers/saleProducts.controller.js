const { saleProductsService } = require('../services');
const mapStatusHTTP = require('../utils/mapStatusHTTP');

const getSaleProducts = async (_req, res) => {
  const { status, data } = await saleProductsService.getSaleProducts();
  res.status(mapStatusHTTP(status)).json(data);
};

module.exports = {
  getSaleProducts,
};