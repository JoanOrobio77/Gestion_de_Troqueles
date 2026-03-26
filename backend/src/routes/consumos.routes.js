const express = require("express");
const consumosController = require("../controllers/consumos.controller");

const router = express.Router();

router.get("/", consumosController.list);
router.post("/", consumosController.create);

module.exports = router;
