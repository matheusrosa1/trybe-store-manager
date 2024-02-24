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

// .

module.exports = {
  findAll,
  findById,
};