const checkRequireFields = require('../utils/checkRequireFields');

const validateProductsFields = (req, res, next) => {
  const { body } = req;

  const requiredFields = ['name'];

  const registerProductError = checkRequireFields(body, requiredFields);
  if (registerProductError) return res.status(400).json({ message: registerProductError });

  if (body.name.length < 5) {
    return res.status(422).json({
      message: '"name" length must be at least 5 characters long',
    });
  }

  return next();
};

module.exports = validateProductsFields;