const router = require("express").Router();

router.use("/trabajadores", require("./trabajadores/trabajadores.routes"));

module.exports = router;
