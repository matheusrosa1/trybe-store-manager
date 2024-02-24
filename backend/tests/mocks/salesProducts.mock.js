const dates = '2024-02-24T16:46:30.000Z';

const salesProductsFromDB = [
  {
    saleId: 1,
    date: dates,
    productId: 1,
    quantity: 5,
  },
  {
    saleId: 1,
    date: dates,
    productId: 2,
    quantity: 10,
  },
  {
    saleId: 2,
    date: dates,
    productId: 3,
    quantity: 15,
  },
];

const salesProductsFromModel = [
  {
    saleId: 1,
    date: dates,
    productId: 1,
    quantity: 5,
  },
  {
    saleId: 1,
    date: dates,
    productId: 2,
    quantity: 10,
  },
  {
    saleId: 2,
    date: dates,
    productId: 3,
    quantity: 15,
  },
];

const saleProductsByIdFromDB = [
  {
    date: dates,
    productId: 1,
    quantity: 5,
  },
  {
    date: dates,
    productId: 2,
    quantity: 10,
  },
];

const saleProductsByIdFromModel = [
  {
    date: dates,
    productId: 1,
    quantity: 5,
  },
  {
    date: dates,
    productId: 2,
    quantity: 10,
  },
];

module.exports = {
  salesProductsFromDB,
  salesProductsFromModel,
  saleProductsByIdFromDB,
  saleProductsByIdFromModel,
};