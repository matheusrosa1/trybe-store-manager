const { salesProductsModel } = require('../models');

const getSaleProducts = async () => {
  const saleProducts = await salesProductsModel.findAll();
  return { status: 'SUCCESSFUL', data: saleProducts };
};

module.exports = {
  getSaleProducts,
};