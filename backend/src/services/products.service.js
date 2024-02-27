const { productsModel } = require('../models');

const getProducts = async () => {
  const products = await productsModel.findAll();
  return { status: 'SUCCESSFUL', data: products };
};

const getProductById = async (productId) => {
  const product = await productsModel.findById(productId);
  if (!product) return { status: 'NOT_FOUND', data: { message: 'Product not found' } };
  return { status: 'SUCCESSFUL', data: product };
};

const createProduct = async (productData) => {
  const insertId = await productsModel.insert(productData);
  const newProduct = await productsModel.findById(insertId);
  return { status: 'CREATED', data: newProduct };
};

const updateProduct = async (productId, productToUpdate) => {
  await productsModel.update(productId, productToUpdate);
  const updatedProduct = await productsModel.findById(productId);
  if (!updatedProduct) return { status: 'NOT_FOUND', data: { message: 'Product not found' } };
  return { status: 'SUCCESSFUL', data: updatedProduct };
};

const deleteProduct = async (productId) => {
  const findProductById = await productsModel.findById(productId);
  if (!findProductById) {
    return { status: 'NOT_FOUND', data: { message: 'Product not found' } };
  }
  await productsModel.deleteProduct(productId);
  return { status: 'NOT_CONTENT', data: {} };
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};