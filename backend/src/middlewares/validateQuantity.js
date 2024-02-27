const validateQuantity = (req, res, next) => {
  const salesData = req.body;

  const hasQuantity = salesData.every((sale) => sale.quantity !== undefined);

  const isValidQuantity = salesData.every((sale) => sale.quantity >= 1);

  // . .

  if (!hasQuantity) {
    return res.status(400).json({ message: '"quantity" is required' });
  }

  if (hasQuantity && !isValidQuantity) {
    return res.status(422).json({ message: '"quantity" must be greater than or equal to 1' });
  }

  return next();
};

module.exports = validateQuantity;