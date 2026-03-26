const express = require("express");
const tiemposController = require("../controllers/tiempos.controller");

const router = express.Router();

router.get("/", tiemposController.list);
router.post("/", tiemposController.create);

module.exports = router;
