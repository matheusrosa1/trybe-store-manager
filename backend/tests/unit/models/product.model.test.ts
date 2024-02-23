const { expect } = require('chai');
const sinon = require('sinon');
import { productModel } from "../../../src/models";
import connection from "../../../src/models/connection";
import { productFromDB, productsFromDB } from "../../mocks/product.mock";


describe('Realizando testes - PRODUCT MODEL:', function () {
  it('Recuperando os produtos com sucesso', async function () {
    sinon.stub(connection, 'execute').resolves([productsFromDB]);

    const products = await productModel.findAll();
    expect(products).to.be.an('array');
  })
})