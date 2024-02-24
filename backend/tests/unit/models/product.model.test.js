const { expect } = require('chai');
const sinon = require('sinon');
const { productsModel } = require('../../../src/models');

const { productsFromDB, productFromDB, productFromModel } = require('../../mocks/product.mock');

const connection = require('../../../src/models/connection');

describe('Realizando testes - PRODUCT MODEL:', function () {
  it('Recuperando os produtos com sucesso', async function () {
    sinon.stub(connection, 'execute').resolves([productsFromDB]);

    const products = await productsModel.findAll();
    expect(products).to.be.an('array');
    expect(products).to.have.lengthOf(3);
    expect(products).to.be.equal(productsFromDB);
  });
  
  it('Recuperando produto por id com sucesso', async function () {
    sinon.stub(connection, 'execute').resolves([[productFromDB]]);

    const inputData = 42;
    const product = await productsModel.findById(inputData);
    expect(product).to.be.deep.equal(productFromModel);
  });

  it('Cadastrando um novo produto com sucesso', async function () {
    sinon.stub(connection, 'execute').resolves([{ insertId: 42 }]);

    const inputData = { name: 'xablau' };
    const insertId = await productsModel.insert(inputData);

    expect(insertId).to.be.a('number');
    expect(insertId).to.equal(42);
  });

  afterEach(function () { 
    sinon.restore();
  });
});