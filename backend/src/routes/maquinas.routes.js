const express = require("express");
const maquinasController = require("../controllers/maquinas.controller");

const router = express.Router();

router.get("/", maquinasController.list);
router.get("/:id", maquinasController.getById);
router.post("/", maquinasController.create);
router.put("/:id", maquinasController.update);
router.delete("/:id", maquinasController.remove);

module.exports = router;

