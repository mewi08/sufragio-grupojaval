const router = require("express").Router();
const controller = require("./elecciones.controller");

router.get("/comite/:idcomite/candidatos", controller.getCandidates);
router.get("/comite/:idcomite/resultados", controller.getElectionResults);
router.post("/votar", controller.registerVote);

module.exports = router;
