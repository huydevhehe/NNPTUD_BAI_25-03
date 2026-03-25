var express = require('express');
var router = express.Router();

console.log("index route loaded");

try {
  const inventoryRoutes = require("./inventory");
  console.log("inventoryRoutes type:", typeof inventoryRoutes);

  router.use("/inventory", inventoryRoutes);
} catch (err) {
  console.error("ERROR LOADING INVENTORY:", err);
}

router.get('/', function (req, res, next) {
  res.send('OK');
});

module.exports = router;