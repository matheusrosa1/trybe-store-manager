const { expect } = require('chai');
const chai = require('chai');
const sinon = require('sinon');
const sinonChai = require('sinon-chai');

chai.use(sinonChai);
const { productsService } = require('../../../src/services');
const { productsFromServiceSuccessful, productsFromModel, productFromModel, newProductFromServiceSuccessful, newProductFromModel } = require('../../mocks/product.mock');
const { productsController } = require('../../../src/controllers');
const middlewares = require('../../../src/middlewares/index');

describe('Realizando testes - PRODUCT CONTR0LLER:', function () {
  it('Recupera todos os produtos com sucesso', async function () {
    sinon.stub(productsService, 'getProducts').resolves(productsFromServiceSuccessful);

    const req = { params: { }, body: { } };
    const res = {
      status: sinon.stub().returnsThis(),
      json: sinon.stub(),
    };

    await productsController.getProducts(req, res);
    expect(res.status).to.have.been.calledWith(200);
    expect(res.json).to.have.been.calledWith(productsFromModel);
  });

  it('Recupera um produto por id com sucesso', async function () {
    const productId = 42;
    const product = {
      id: 42,
      name: 'Martelo de Thor',
    };

    sinon.stub(productsService, 'getProductById').resolves({ status: 'SUCCESSFUL', data: product });

    const req = { params: { productId }, body: { } };
    const res = {
      status: sinon.stub().returnsThis(),
      json: sinon.stub(),
    };

    await productsController.getProductById(req, res);
    expect(res.status).to.have.been.calledWith(200);
    expect(res.json).to.have.been.calledWith(productFromModel);
  });

  it('Cria um novo produto com sucesso', async function () {
    sinon.stub(productsService, 'createProduct').resolves(newProductFromServiceSuccessful);

    const req = {
      params: 99,
      body: {
        name: 'Computador',
      },
    };
    const res = {
      status: sinon.stub().returnsThis(),
      json: sinon.stub(),
    };

    await productsController.postNewProduct(req, res);
    expect(res.status).to.have.been.calledWith(201);
    expect(res.json).to.have.been.calledWith(newProductFromModel);
  });

  it('Verifica se o campo name é obrigatório', async function () {
    const req = {
      params: 99,
      body: { },
    };
    const res = {
      status: sinon.stub().returnsThis(),
      json: sinon.stub(),
    };

    const next = sinon.stub();

    await middlewares.validateProductsFields(req, res, next);
    expect(res.status).to.have.been.calledWith(400);
    expect(res.json).to.have.been.calledWith({ message: '"name" is required' });
  });
  it('Verifica se não é possível inserir um campo name com menos de 5 letras', async function () {
    const req = {
      params: 99,
      body: {
        name: 't',
      },
    };
    const res = {
      status: sinon.stub().returnsThis(),
      json: sinon.stub(),
    };

    const next = sinon.stub();
    await middlewares.validateProductsFields(req, res, next);
    expect(res.status).to.have.been.calledWith(422);
    expect(res.json).to.have.been.calledWith({ message: '"name" length must be at least 5 characters long' });
  });
  afterEach(function () { 
    sinon.restore();
  });
});