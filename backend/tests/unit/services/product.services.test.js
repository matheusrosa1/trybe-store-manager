const { expect } = require('chai');
const sinon = require('sinon');
const { productsService } = require('../../../src/services');
const { productsFromModel,
  productFromModel, 
  newProductFromModel } = require('../../mocks/product.mock');
const { productsModel } = require('../../../src/models');

describe('Realizando testes - PRODUCT SERVICE:', function () {
  it('Recuperando os produtos com sucesso', async function () {
    sinon.stub(productsModel, 'findAll').resolves(productsFromModel);

    const responseData = [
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

    const responseService = await productsService.getProducts();
    expect(responseService.status).to.equal('SUCCESSFUL');
    expect(responseService.data).to.be.an('array');
    expect(responseService.data).to.be.deep.equal(responseData);
    expect(responseService.data).to.have.lengthOf(3);
  });

  it('Recuperando um produto por id com sucesso', async function () { 
    sinon.stub(productsModel, 'findById').resolves(productFromModel);
    const responseData = {
      id: 42,
      name: 'Martelo de Thor',  
    };
    const inputData = 42;
    
    const responseService = await productsService.getProductById(inputData);

    expect(responseService.status).to.equal('SUCCESSFUL');
    expect(responseService.data).to.be.deep.equal(responseData);
  });

  it('Rebendo um produto de ID não encontrado', async function () {
    sinon.stub(productsModel, 'findById').resolves(undefined);
    const inputData = 99999;
    
    const responseService = await productsService.getProductById(inputData);

    expect(responseService.status).to.equal('NOT_FOUND');
    expect(responseService.data).to.be.deep.equal({ message: 'Product not found' });
  });

  it('Criando um novo produto com sucesso', async function () {
    sinon.stub(productsModel, 'insert').resolves(99);
    sinon.stub(productsModel, 'findById').resolves(newProductFromModel);

    const inputData = {
      name: 'Computador',
    };

    const responseData = {
      id: 99,
      name: 'Computador', 
    };

    const responseService = await productsService.createProduct(inputData);

    expect(responseService.status).to.equal('CREATED');
    expect(responseService.data).to.be.an('object'); 
    expect(responseService.data).to.be.deep.equal(responseData);
  });
  
  afterEach(function () { 
    sinon.restore();
  });
});