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
  const query = 'INSERT INTO sales_products (sale_id, product_id, quantity) VALUES (?, ?, ?)';
  const getSales = saleData.map((sale) => connection
    .execute(query, [saleId, sale.productId, sale.quantity]));
  Promise.all([getSales]);
  return saleId;
};

const insert = async (saleData) => { 
  const insertId = await insertSales();
  const saleId = await insertSalesProducts(insertId, saleData);
  return saleId;
};

const getProductsId = async (productId) => {
  const [productIds] = await connection.execute(
    `SELECT
      PR.id
    FROM products AS PR
    WHERE PR.id = ?`,
    [productId],
  );
  return productIds;
}; 

const deleteSale = async (saleId) => {
  const query = 'DELETE FROM sales_products WHERE sale_id = ?';
  await connection.execute(query, [saleId]);
};

module.exports = {
  findAll,
  findById,
  insertSales,
  insertSalesProducts,
  insert,
  getProductsId,
  deleteSale,
};