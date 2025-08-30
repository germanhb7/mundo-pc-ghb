const { Router } = require("express");
const products = require("../products");

const router = Router();

router.get("/", (req, res) => {
  res.render("home", {
    title: "Home | Mundo PC GHB",
    products: products.all()
  });
});

router.get("/realtimeproducts", (req, res) => {
  res.render("realTimeProducts", {
    title: "Productos en tiempo real | Mundo PC GHB"
  });
});

module.exports = router;
