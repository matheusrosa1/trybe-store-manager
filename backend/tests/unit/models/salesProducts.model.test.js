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
  afterEach(function () {
    sinon.restore();
  });
});