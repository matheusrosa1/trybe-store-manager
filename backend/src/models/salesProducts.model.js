const { getArrayFormattedColumnNames, 
  getArrayFormattedPlaceholders } = require('../utils/generateFormattedArrayQuery');
const { getFormattedPlaceholders } = require('../utils/generateFormattedQuery');
const connection = require('./connection');

const findAll = async () => {
  const [salesProducts] = await connection.execute(`
  SELECT
    SP.sale_id AS "saleId",
    SA.date AS "date",
    SP.product_id AS "productId",
    SP.quantity AS "quantity"
  FROM sales_products AS SP
  INNER JOIN sales AS SA
  ON SA.id = SP.sale_id
  ORDER BY SP.sale_id, SP.product_id;
  `);
  return salesProducts;
};

const findById = async (saleId) => {
  const [sale] = await connection.execute(
    `SELECT
      SA.date AS "date",
      SP.product_id AS "productId",
      SP.quantity AS "quantity"
  FROM sales_products AS SP INNER JOIN sales AS SA
    ON SA.id = SP.sale_id
  WHERE SP.sale_id = ?
  ORDER BY SP.sale_id, SP.product_id;`,
    [saleId],
  );
  return sale;
}; 

const insertSales = async () => {
  const query = 'INSERT INTO sales (date) VALUES (NOW())';
  const [{ insertId }] = await connection.execute(query);
  return insertId;
};

const insertSalesProducts = async (saleId, saleData) => {
  const [{ productId, quantity }] = saleData;
  /*   const placeholders = getFormattedPlaceholders(saleData); */
  const query = 'INSERT INTO sales_products (sale_id, product_id, quantity) VALUES (?, ?, ?)';
  /*   const values = saleData.map((product) => [insertId, product.productId, product.quantity]); */
  await connection.execute(query, [saleId, productId, quantity]);
  return saleId;
};

const insert = async (saleData) => { 
  const insertId = await Promise.all(insertSales());
  const saleId = await insertSalesProducts(insertId, saleData /* saleData.products */);
  return saleId;
};
// .

module.exports = {
  findAll,
  findById,
  insert,
};