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

const newProductFromModel = {
  id: 99,
  name: 'Computador',
};

const productsFromServiceSuccessful = {
  status: 'SUCCESSFUL',
  data: productsFromModel,
};

const productFromServiceSuccesful = {
  status: 'SUCCESSFUL',
  data: productFromModel,
};  

const productFromServiceNotFound = {
  status: 'NOT_FOUND',
  data: {
    message: 'message',
  },
};

const newProductFromServiceSuccessful = {
  status: 'CREATED',
  data: newProductFromModel,
};

module.exports = {
  productsFromServiceSuccessful,
  productsFromDB,
  productsFromModel,
  productFromDB,
  productFromModel,
  productFromServiceNotFound,
  productFromServiceSuccesful,
  newProductFromModel,
  newProductFromServiceSuccessful,
};