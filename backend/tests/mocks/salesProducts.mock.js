const dateExample = '2024-02-24T16:46:30.000Z';

const salesProductsFromDB = [
  {
    saleId: 1,
    date: dateExample,
    productId: 1,
    quantity: 5,
  },
  {
    saleId: 1,
    date: dateExample,
    productId: 2,
    quantity: 10,
  },
  {
    saleId: 2,
    date: dateExample,
    productId: 3,
    quantity: 15,
  },
];

const salesProductsFromModel = [
  {
    saleId: 1,
    date: dateExample,
    productId: 1,
    quantity: 5,
  },
  {
    saleId: 1,
    date: dateExample,
    productId: 2,
    quantity: 10,
  },
  {
    saleId: 2,
    date: dateExample,
    productId: 3,
    quantity: 15,
  },
];

const saleProductsByIdFromDB = [
  {
    date: dateExample,
    productId: 1,
    quantity: 5,
  },
  {
    date: dateExample,
    productId: 2,
    quantity: 10,
  },
];

const saleProductsByIdFromModel = [
  {
    date: dateExample,
    productId: 1,
    quantity: 5,
  },
  {
    date: dateExample,
    productId: 2,
    quantity: 10,
  },
];

const newSaleProductFromModel = {
  id: 42,
  itemsSold: [
    {
      productId: 1,
      quantity: 1,
    },
    {
      productId: 2,
      quantity: 5,
    },
  ],
};

const newSaleFromServiceSuccesful = {
  status: 'CREATED',
  data: newSaleProductFromModel,
};

const salesProductsFromServiceSuccesful = {
  status: 'SUCCESSFUL',
  data: salesProductsFromModel,
};

const saleProductsByIdFromServiceSuccesful = {
  status: 'SUCCESSFUL',
  data: saleProductsByIdFromModel,
};

const salesProductsFromServiceNotFound = {
  status: 'NOT_FOUND',
  data: {
    message: 'message',
  },
};

module.exports = {
  salesProductsFromDB,
  salesProductsFromModel,
  saleProductsByIdFromDB,
  saleProductsByIdFromModel,
  salesProductsFromServiceSuccesful,
  salesProductsFromServiceNotFound,
  saleProductsByIdFromServiceSuccesful,
  newSaleProductFromModel,
  newSaleFromServiceSuccesful,
};