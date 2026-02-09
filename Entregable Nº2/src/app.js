const express = require("express");
const bodyParser = require("body-parser");
const { engine } = require("express-handlebars");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const productsRouter = require("./routes/products.router"); 
const cartsRouter = require("./routes/carts.router");
const viewsRouter = require("./routes/views.router");

const productManager = require('./productManagerInstance');

const app = express();
const port = 8080;

const server = http.createServer(app);
const io = new Server(server);

app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', './Entregable Nº2/src/views');

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

app.set('io', io);

app.use("/", viewsRouter);
app.use("/api/products", productsRouter); 
app.use("/api/carts", cartsRouter);

io.on('connection', (socket) => {
  console.log('Nuevo cliente conectado');
  
  socket.emit('updateProducts', productManager.products);
  
  socket.on('createProduct', (product) => {
    const newProduct = productManager.addProduct(product);
    io.emit('updateProducts', productManager.products);
  });
  
  socket.on('deleteProduct', (pid) => {
    productManager.deleteProduct(pid);
    io.emit('updateProducts', productManager.products);
  });
  
  socket.on('disconnect', () => {
    console.log('Cliente desconectado');
  });
});

server.listen(port, () => {
  console.log(`Servidor escuchando en el puerto: ${port}`);
});
