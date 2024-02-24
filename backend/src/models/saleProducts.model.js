const connection = require('./connection');

const findAll = async () => {
  const [saleProducts] = await connection.execute(`
  SELECT
    SP.sale_id,
    SA.date,
    SP.product_id,
    SP.quantity
  FROM sales_products AS SP INNER JOIN products AS PR
  ON SP.product_id = PR.id
  INNER JOIN sales AS SA
  ON SA.id = SP.sale_id
  `);
  return saleProducts;
};

module.exports = {
  findAll,
};