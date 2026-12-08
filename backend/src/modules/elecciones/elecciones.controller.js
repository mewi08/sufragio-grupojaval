const service = require("./elecciones.service");
const { sendSuccess } = require("../../shared/utils/response");

exports.getCandidates = async (req, res) => {
  const data = await service.getCandidates(req.params.ideleccion);
  sendSuccess(res, { data });
};

exports.getElectionResults = async (req, res) => {
  const data = await service.getElectionResults(req.params.ideleccion);
  sendSuccess(res, { data });
};

exports.getElections = async (req, res) => {
  const data = await service.getElections();
  sendSuccess(res, { data });
}

exports.getActiveElection = async (req, res) => {
  const data = await service.getActiveElection(req.params.dni);
  sendSuccess(res, { data });
};

exports.registerVote = async (req, res) => {
  await service.registerVote(req.body);
  sendSuccess(res, { message: "Voto registrado" }, 201);
};
