const { salesProductsService } = require('../services');
const mapStatusHTTP = require('../utils/mapStatusHTTP');

const getSalesProducts = async (_req, res) => {
  const { status, data } = await salesProductsService.getSalesProducts();
  res.status(mapStatusHTTP(status)).json(data);
};

const getSaleProductsById = async (req, res) => {
  try {
    const { saleId } = req.params;
    const { status, data } = await salesProductsService.getSaleProductsById(saleId);
    res.status(mapStatusHTTP(status)).json(data);
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({ error: 'Erro interno do servidor.' });
  }
};

const postNewSale = async (req, res) => {
  try {
    const { status, data } = await salesProductsService.createSaleProduct(req.body);
    return res.status(mapStatusHTTP(status)).json(data);
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({ error: 'Erro interno do servidor.' });
  }
};

const deleteSale = async (req, res) => {
  try {
    const { saleId } = req.params;
    const { status, data } = await salesProductsService.deleteSale(+saleId);
    return res.status(mapStatusHTTP(status)).json(data);
  } catch (error) {
    console.error(error.message);
    return res.status(500).json({ error: 'Erro interno do servidor.' });
  }
};

module.exports = {
  getSalesProducts,
  getSaleProductsById,
  postNewSale,
  deleteSale,
};