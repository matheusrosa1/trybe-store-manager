const mapStatusHTTP = require('../mapStatusHTTP');
const { productService } = require('../services');

const getProducts = async (_req, res) => {
  const { status, data } = await productService.getProducts();
  return res.status(mapStatusHTTP(status)).json(data);
};

const getProductById = async (req, res) => {
  try {
    const { productId } = req.params;
    const { status, data } = await productService.getProductById(productId);
    return res.status(mapStatusHTTP(status)).json(data);
  } catch (error) {
    console.error('Erro no controlador getProductById:', error);
    return res.status(500).json({ error: 'Erro interno do servidor.' });
  }
};

module.exports = {
  getProducts,
  getProductById,
};