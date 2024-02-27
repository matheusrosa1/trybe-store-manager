const { getFormattedColumnNames, 
  getFormattedPlaceholders } = require('../utils/generateFormattedQuery');
const connection = require('./connection');

const findAll = async () => {
  const [products] = await connection.execute('SELECT * FROM products');
  return products;
};

const findById = async (productId) => {
  const [[product]] = await connection
    .execute('SELECT * FROM products WHERE id = ?', [productId]);
  return product;
};

const insert = async (productData) => {
  const columns = getFormattedColumnNames(productData);
  const placeholders = getFormattedPlaceholders(productData);
  const query = `INSERT INTO products (${columns}) VALUE (${placeholders})`;

  const [{ insertId }] = await connection.execute(query, [...Object.values(productData)]);
  return insertId;
};

const update = async (productId, productData) => {
  const entries = Object.entries(productData);
  const query = `UPDATE products SET ${entries.map(([key]) => `${key} = ?`)
    .join(', ')} WHERE id = ?`;

  await connection.execute(query, [...Object.values(productData), productId]);
};

const deleteProduct = async (productId) => {
  const query = 'DELETE FROM products WHERE id = ?';
  await connection.execute(query, [productId]);
};

module.exports = {
  findAll,
  findById,
  insert,
  update,
  deleteProduct,
};