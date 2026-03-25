const express = require("express");
const router = express.Router();
const inventoryController = require("../controllers/inventory");

router.get("/", inventoryController.getAll);
router.get("/:id", inventoryController.getById);

router.post("/add-stock", inventoryController.addStock);
router.post("/remove-stock", inventoryController.removeStock);
router.post("/reserve", inventoryController.reserve);
router.post("/sold", inventoryController.sold);

module.exports = router;