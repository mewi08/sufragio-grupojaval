const service = require("./elecciones.service");
const { sendSuccess } = require("../../shared/utils/response");

exports.getCandidates = async (req, res) => {
  const data = await service.getCandidates(req.params.idcomite);
  sendSuccess(res, { data });
};

exports.getElectionResults = async (req, res) => {
  const data = await service.getElectionResults(req.params.idcomite);
  sendSuccess(res, { data });
};

exports.getActiveElections = async (req, res) => {
  const data = await service.getActiveElections();
  sendSuccess(res, { data });
};

exports.registerVote = async (req, res) => {
  await service.registerVote(req.body);
  sendSuccess(res, { message: "Voto registrado" }, 201);
};
