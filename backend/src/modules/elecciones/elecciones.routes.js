const router = require("express").Router();
const controller = require("./elecciones.controller");

router.get("/", controller.getElections);
router.get("/:ideleccion/candidatos", controller.getCandidates);
router.get("/:ideleccion/resultados", controller.getElectionResults);
router.get("/activa", controller.getActiveElection);
router.post("/votar", controller.registerVote);

module.exports = router;
