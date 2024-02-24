const { saleProductsModel } = require('../models');

const getSaleProducts = async () => {
  const saleProducts = await saleProductsModel.findAll();
  return { status: 'SUCCESSFUL', data: saleProducts };
};

module.exports = {
  getSaleProducts,
};