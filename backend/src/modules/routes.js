const router = require("express").Router();

router.use("/trabajadores", require("./trabajadores/trabajadores.routes"));
router.use("/elecciones", require("./elecciones/elecciones.routes"));

module.exports = router;
