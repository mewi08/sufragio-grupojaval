import { callApi } from "../../api/request";

export const list = () => callApi.get("/trabajadores");
export const get = (id) => callApi.get(`/trabajadores/${id}`);
export const findWorkerByDni = (dni) => callApi.get(`/trabajadores/buscar/${dni}`);
export const create = (data) => callApi.post("/trabajadores", data);
export const update = (id, data) => callApi.put(`/trabajadores/${id}`, data);
export const remove = (id) => callApi.delete(`/trabajadores/${id}`);
