const productsFromDB = [
  {
    id: 1,
    name: 'Martelo de Thor',
  },
  {
    id: 2,
    name: 'Traje de encolhimento',
  },
  {
    id: 3,
    name: 'Escudo do CapitÃ£o AmÃ©rica',
  },
];

const productsFromModel = [
  {
    id: 1,
    name: 'Martelo de Thor',
  },
  {
    id: 2,
    name: 'Traje de encolhimento',
  },
  {
    id: 3,
    name: 'Escudo do CapitÃ£o AmÃ©rica',
  },
];

const productFromDB = {
  id: 42,
  name: 'Martelo de Thor',
};

const productFromModel = {
  id: 42,
  name: 'Martelo de Thor',
};

const productsFromServiceSuccessful = {
  status: 'SUCCESSFUL',
  data: productFromModel,
};

const productsFromServiceNotFound = {
  status: 'NOT_FOUND',
  data: {
    message: 'Product not found',
  },
};

module.exports = {
  productsFromServiceSuccessful,
  productsFromDB,
  productsFromModel,
  productFromDB,
  productFromModel,
  productsFromServiceNotFound,
};