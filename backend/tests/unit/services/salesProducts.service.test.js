const { expect } = require('chai');
const sinon = require('sinon');
const { salesProductsModel } = require('../../../src/models');
const { salesProductsFromModel, saleProductsByIdFromModel, newSaleProductFromModel } = require('../../mocks/salesProducts.mock');
const { salesProductsService } = require('../../../src/services');

describe('Realizando testes - SALES PRODUCTS SERVICE:', function () {
  it('Recuperando os sales products com sucesso', async function () {
    sinon.stub(salesProductsModel, 'findAll').resolves(salesProductsFromModel);

    const dateExample = '2024-02-24T16:46:30.000Z';
    const responseData = [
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

    const responseService = await salesProductsService.getSalesProducts();
    expect(responseService.status).to.equal('SUCCESSFUL');
    expect(responseService.data).to.be.an('array');
    expect(responseService.data).to.be.deep.equal(responseData);
    expect(responseService.data).to.have.lengthOf(3);
  });

  it('Recuperando uma com um saleId com sucesso', async function () {
    sinon.stub(salesProductsModel, 'findById').resolves(saleProductsByIdFromModel);

    const saleId = 1;
    const dateExample = '2024-02-24T16:46:30.000Z';

    const responseData = [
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

    const responseService = await salesProductsService.getSaleProductsById(saleId);
    expect(responseService.status).to.equal('SUCCESSFUL');
    expect(responseService.data).to.be.an('array');
    expect(responseService.data).to.be.deep.equal(responseData);
    expect(responseService.data).to.have.lengthOf(2);
  });

  it('Tentando recuperar um saleId que não existe', async function () {
    sinon.stub(salesProductsModel, 'findById').resolves([]);

    const saleId = 99999;

    const responseService = await salesProductsService.getSaleProductsById(saleId); 

    expect(responseService.status).to.equal('NOT_FOUND');
    expect(responseService.data).to.be.deep.equal({ message: 'Sale not found' });
  });

  it('Adiciona uma nova venda com sucesso', async function () {
    sinon.stub(salesProductsModel, 'insert').resolves(42);
    sinon.stub(salesProductsModel, 'findById').resolves(newSaleProductFromModel); 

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

    const responseData = {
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

    const responseService = await salesProductsService.createSaleProduct(inputData);

    expect(responseService.status).to.equal('CREATED');
    expect(responseService.data).to.be.an('object'); 
    expect(responseService.data).to.be.deep.equal(responseData);
  });

  /*   it('Verificando se não é possível adicionar uma sale com um productId não existente', async function () {
    
  }); */
  afterEach(function () { 
    sinon.restore();
  });
});