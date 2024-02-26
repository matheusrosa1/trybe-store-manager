const { salesProductsModel } = require('../models');

const getSalesProducts = async () => {
  const salesProducts = await salesProductsModel.findAll();
  return { status: 'SUCCESSFUL', data: salesProducts };
};

const getSaleProductsById = async (saleId) => {
  const saleProducts = await salesProductsModel.findById(saleId);
  if (saleProducts.length === 0) {
    return {
      status: 'NOT_FOUND', data: { message: 'Sale not found' } }; 
  }
  return { status: 'SUCCESSFUL', data: saleProducts };
};

const createSaleProduct = async (saleData) => {
  const insertId = await salesProductsModel.insert(saleData);
  /*   const newSale = await salesProductsModel.findById(insertId); */
  return { status: 'CREATED',
    data: {
      id: insertId,
      itemsSold: saleData,
    } };
};

module.exports = {
  getSalesProducts,
  getSaleProductsById,
  createSaleProduct,
};