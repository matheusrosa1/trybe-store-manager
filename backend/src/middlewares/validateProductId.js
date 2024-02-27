const validateProductId = (req, res, next) => {
  const salesData = req.body;

  const hasProductId = salesData.every((sale) => sale.productId);

  if (!hasProductId) {
    return res.status(400).json({ message: '"productId" is required' });
  }
  return next();
};

module.exports = validateProductId;