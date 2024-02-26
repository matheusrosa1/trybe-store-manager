const { expect } = require('chai');
const chai = require('chai');
const sinon = require('sinon');
const sinonChai = require('sinon-chai');
const { salesProductsService } = require('../../../src/services');
const { salesProductsFromServiceSuccesful, salesProductsFromModel, saleProductsByIdFromServiceSuccesful, saleProductsByIdFromModel, newSaleProductFromModel, newSaleFromServiceSuccesful } = require('../../mocks/salesProducts.mock');
const { salesProductsController } = require('../../../src/controllers');

chai.use(sinonChai);

describe('Realizando testes - SALES PRODUCTS CONTROLLER:', function () {
  it('Recupera todos os sales products com sucesso', async function () {
    sinon.stub(salesProductsService, 'getSalesProducts').resolves(salesProductsFromServiceSuccesful);

    const req = { params: {}, body: {} };
    const res = {
      status: sinon.stub().returnsThis(),
      json: sinon.stub(),
    };

    await salesProductsController.getSalesProducts(req, res);
    expect(res.status).to.have.been.calledWith(200);
    expect(res.json).to.have.been.calledWith(salesProductsFromModel);
  });

  it('Recupera um saleProducts por id com sucesso', async function () {
    sinon.stub(salesProductsService, 'getSaleProductsById').resolves(saleProductsByIdFromServiceSuccesful);

    const saleId = 1;

    const req = { params: { saleId }, body: { } };
    const res = {
      status: sinon.stub().returnsThis(),
      json: sinon.stub(),
    };

    await salesProductsController.getSaleProductsById(req, res);
    expect(res.status).to.have.been.calledWith(200);
    expect(res.json).to.have.been.calledWith(saleProductsByIdFromModel);
  });

  it('Adiciona uma nova venda com sucesso', async function () {
    sinon.stub(salesProductsService, 'createSaleProduct').resolves(newSaleFromServiceSuccesful);

    const req = {
      params: 42,
      body: newSaleProductFromModel,
    };
    const res = {
      status: sinon.stub().returnsThis(),
      json: sinon.stub(),
    };

    await salesProductsController.postNewSale(req, res);
    expect(res.status).to.have.been.calledWith(201);
    expect(res.json).to.have.been.calledWith(newSaleProductFromModel);
  });

  afterEach(function () { 
    sinon.restore();
  });
});
