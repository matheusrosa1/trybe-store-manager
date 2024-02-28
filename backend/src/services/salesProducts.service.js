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
  const getProductsIdFromSaleData = saleData.map(async (sale) => {
    const productIds = await salesProductsModel.getProductsId(sale.productId);
    return productIds.length > 0; // Se houver algum produto com esse ID
  });
  const productExistsArray = await Promise.all(getProductsIdFromSaleData); 

  if (!productExistsArray.every((exists) => exists)) {
    // Verifica se todos os elementos do productExistsArray são "true". Se pelo menos um elemento for false significa que que pelo menos um produto não foi encontrado e ai retorna NOT_FOUND
    return {
      status: 'NOT_FOUND',
      data: { message: 'Product not found' },
    };
  }
  const insertId = await salesProductsModel.insert(saleData);
  return { status: 'CREATED',
    data: {
      id: insertId,
      itemsSold: saleData,
    } };
};

const deleteSale = async (saleId) => {
  const findSaleById = await salesProductsModel.findById(saleId);
  if (findSaleById.length < 1) {
    return { status: 'NOT_FOUND', data: { message: 'Sale not found' } };
  }
  await salesProductsModel.deleteSale(saleId);
  return { status: 'NOT_CONTENT', data: {} };
};

// . .

module.exports = {
  getSalesProducts,
  getSaleProductsById,
  createSaleProduct,
  deleteSale,
};