const connection = require('./connection');

const findAll = async () => {
  const [products] = await connection.execute('SELECT * FROM products');
  return products;
};

const findById = async (productId) => {
  try {
    // Adicione uma verificação para productId não ser undefined
    if (productId === undefined) {
      throw new Error('ID do produto não fornecido');
    }

    const [[product]] = await connection
      .execute('SELECT * FROM products WHERE id = ?', [productId]);
    console.log(product);
    return product;
  } catch (error) {
    console.error('Erro em findById:', error);
    throw error; // relance o erro para propagá-lo para o chamador
  }
};

module.exports = {
  findAll,
  findById,
};