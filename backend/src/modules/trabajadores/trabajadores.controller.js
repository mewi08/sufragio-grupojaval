const service = require("./trabajadores.service");
const { sendSuccess } = require("../../shared/utils/response");

exports.list = async (req, res) => {
  const data = await service.list();
  sendSuccess(res, { data });
};

exports.get = async (req, res) => {
  const data = await service.get(req.params.id);
  sendSuccess(res, { data });
};

exports.findWorkerByDni = async (req, res) => {
  const data = await service.findWorkerByDni(req.params.dni);
  sendSuccess(res, { data });
};

exports.create = async (req, res) => {
  const id = await service.create(req.body);
  sendSuccess(res, { data: id }, 201);
};

exports.update = async (req, res) => {
  await service.update(req.params.id, req.body);
  sendSuccess(res, { message: "Trabajador actualizado" });
};

exports.remove = async (req, res) => {
  await service.remove(req.params.id);
  sendSuccess(res, { message: "Trabajador eliminado" });
};
