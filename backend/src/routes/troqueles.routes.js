const express = require("express");
const troquelesController = require("../controllers/troqueles.controller");

const router = express.Router();

router.get("/", troquelesController.list);
router.get("/en-proceso", troquelesController.listEnProceso);
router.get("/desarrollo", troquelesController.listDesarrollo);
router.get("/finalizados", troquelesController.listFinalizados);
router.get("/:id", troquelesController.getById);

router.post("/", troquelesController.create);
router.put("/:id", troquelesController.update);
router.delete("/:id", troquelesController.remove);

router.put("/:id/iniciar", troquelesController.iniciar);
router.put("/:id/finalizar", troquelesController.finalizar);
router.put("/:id/obsoleto", troquelesController.obsoleto);
router.put("/:id/reactivar", troquelesController.reactivar);

module.exports = router;
