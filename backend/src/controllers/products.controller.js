const { productsService } = require('../services');
const mapStatusHTTP = require('../utils/mapStatusHTTP');

const getProducts = async (_req, res) => {
  const { status, data } = await productsService.getProducts();
  return res.status(mapStatusHTTP(status)).json(data);
};

const getProductById = async (req, res) => {
  try { 
    const { productId } = req.params;
    const { status, data } = await productsService.getProductById(productId);
    return res.status(mapStatusHTTP(status)).json(data);
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({ error: 'Erro interno do servidor.' });
  }
};

const postNewProduct = async (req, res) => {
  try {
    const { status, data } = await productsService.createProduct(req.body);
    return res.status(mapStatusHTTP(status)).json(data);
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({ error: 'Erro interno do servidor.' });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    const { status, data } = await productsService.updateProduct(productId, req.body);
    return res.status(mapStatusHTTP(status)).json(data);
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({ error: 'Erro interno do servidor.' });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { productId } = req.params;
    const { status, data } = await productsService.deleteProduct(productId);
    return res.status(mapStatusHTTP(status)).json(data);
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({ error: 'Erro interno do servidor.' });
  }
};

module.exports = {
  getProducts,
  getProductById,
  postNewProduct,
  updateProduct,
  deleteProduct,
};