const { expect } = require('chai');
const chai = require('chai');
const sinon = require('sinon');
const sinonChai = require('sinon-chai');

chai.use(sinonChai);
const { productService } = require('../../../src/services');
const { productsFromServiceSuccessful } = require('../../mocks/product.mock');
const { productController } = require('../../../src/controllers');

describe('Realizando testes - PRODUCT CONTR0LLER:', function () {
  it('Recupera todos os produtos com sucesso', async function () {
    sinon.stub(productService, 'getProducts').resolves(productsFromServiceSuccessful);

    const req = { params: { }, body: { } };
    const res = {
      status: sinon.stub().returnsThis(),
      json: sinon.stub(),
    };

    await productController.getProducts(req, res);
    expect(res.status).to.have.been.calledWith(200);
  });

  it('Recupera um produto por id com sucesso', async function () {
    const productId = 42;
    const product = {
      id: 42,
      name: 'Martelo de Thor',
    };

    sinon.stub(productService, 'getProductById').resolves({ status: 'SUCCESSFUL', data: product });

    const req = { params: { productId }, body: { } };
    const res = {
      status: sinon.stub().returnsThis(),
      json: sinon.stub(),
    };

    await productController.getProductById(req, res);
    expect(res.status).to.have.been.calledWith(200);
  });
  afterEach(function () { 
    sinon.restore();
  });
});