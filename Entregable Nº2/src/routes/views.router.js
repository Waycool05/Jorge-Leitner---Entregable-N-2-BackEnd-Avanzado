const express = require("express");
const router = express.Router();
const productManager = require("../productManagerInstance");

router.get("/", (req, res) => {
  res.render("home", {
    title: "Home - Lista de Productos",
    products: productManager.products
  });
});

router.get("/realtimeproducts", (req, res) => {
  res.render("realTimeProducts", {
    title: "Productos en Tiempo Real",
    products: productManager.products
  });
});

module.exports = router;
