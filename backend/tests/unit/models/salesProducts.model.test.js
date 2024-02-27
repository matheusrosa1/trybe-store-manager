const { expect } = require('chai');
const sinon = require('sinon');
const connection = require('../../../src/models/connection');
const { salesProductsFromDB,
  saleProductsByIdFromDB, 
  saleProductsByIdFromModel, 
  salesProductsFromModel } = require('../../mocks/salesProducts.mock');
const { salesProductsModel } = require('../../../src/models');

describe('Realizando testes - SALES PRODUCTS MODEL:', function () {
  it('Recuperando os Sales Products com sucesso', async function () {
    sinon.stub(connection, 'execute').resolves([salesProductsFromDB]);

    const salesProducts = await salesProductsModel.findAll();
    expect(salesProducts).to.be.an('array');
    expect(salesProducts).to.have.lengthOf(3);
    expect(salesProducts).to.be.deep.equal(salesProductsFromModel);
  });

  it('Recuperando uma venda de acordo com uma saleId com sucesso', async function () {
    sinon.stub(connection, 'execute').resolves([saleProductsByIdFromDB]);

    const saleId = 1;

    const saleProductsById = await salesProductsModel.findById(saleId);
    expect(saleProductsById).to.be.an('array');
    expect(saleProductsById).to.be.deep.equal(saleProductsByIdFromModel);
  });

  it('Cadastrando uma nova venda com sucesso', async function () {
    sinon.stub(salesProductsModel, 'insertSales').resolves([{ insertId: 42 }]);
    sinon.stub(salesProductsModel, 'insertSalesProducts').resolves([{ insertId: 42 }]);
    sinon.stub(connection, 'execute').resolves([{ insertId: 42 }]);

    const inputData = [
      {
        productId: 1,
        quantity: 1,
      },
      {
        productId: 2,
        quantity: 5,
      },
    ];
    
    const insertId = await salesProductsModel.insert(inputData);
    expect(insertId).to.be.a('number');
    expect(insertId).to.equal(42);
  });

  it('Recuperando os productsIds com sucesso', async function () {
    sinon.stub(salesProductsModel, 'getProductsId').resolves([{ id: 42 }]);

    const inputData = [
      {
        productId: 1,
        quantity: 3,
      },
    ];

    const productId = await salesProductsModel.getProductsId(inputData);
    expect(productId).to.be.an('array');
    expect(productId).to.be.deep.equal([{ id: 42 }]);
  });

  afterEach(function () {
    sinon.restore();
  });
});