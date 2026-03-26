const express = require("express");
const bibliacoController = require("../controllers/bibliaco.controller");

const router = express.Router();

router.get("/", bibliacoController.list);
router.post("/", bibliacoController.create);

module.exports = router;
