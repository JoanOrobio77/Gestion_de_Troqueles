const express = require("express");
const materialesController = require("../controllers/materiales.controller");

const router = express.Router();

router.get("/", materialesController.list);
router.get("/tipos", materialesController.listTipos);
router.get("/unidades", materialesController.listUnidades);
router.get("/:id", materialesController.getById);
router.post("/", materialesController.create);
router.put("/:id", materialesController.update);
router.delete("/:id", materialesController.remove);

module.exports = router;

