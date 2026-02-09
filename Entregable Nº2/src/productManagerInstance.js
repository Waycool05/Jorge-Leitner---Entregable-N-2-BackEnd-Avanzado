const ProductManager = require('./ProductManager');
const path = require('path');

const productsFilePath = path.join(process.cwd(), 'Entregable Nº2', 'src', 'products.json');

const productManager = new ProductManager(productsFilePath);

module.exports = productManager;
