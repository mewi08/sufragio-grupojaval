const router = require("express").Router();
const controller = require("./trabajadores.controller");

router.get("/", controller.list);
router.get("/:id", controller.get);
router.get("/buscar/:dni", controller.findWorkerByDni);
router.post("/", controller.create);
router.put("/:id", controller.update);
router.delete("/:id", controller.remove);

module.exports = router;
