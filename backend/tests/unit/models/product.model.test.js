const { expect } = require('chai');
const sinon = require('sinon');
const { productModel } = require('../../../src/models');

const { productsFromDB, productFromDB, productFromModel } = require('../../mocks/product.mock');

const connection = require('../../../src/models/connection');

describe('Realizando testes - PRODUCT MODEL:', function () {
  it('Recuperando os produtos com sucesso', async function () {
    sinon.stub(connection, 'execute').resolves([productsFromDB]);

    const products = await productModel.findAll();
    expect(products).to.be.an('array');
    expect(products).to.have.lengthOf(3);
    expect(products).to.be.equal(productsFromDB);
  });
  
  it('Recuperando produto por id com sucesso', async function () {
    sinon.stub(connection, 'execute').resolves([[productFromDB]]);

    const inputData = 42;
    const product = await productModel.findById(inputData);
    expect(product).to.be.deep.equal(productFromModel);
  });
  afterEach(function () { 
    sinon.restore();
  });
});