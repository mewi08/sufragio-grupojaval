import { api } from "../../api/request";

export const list = () => api.get("/trabajadores");
export const get = (id) => api.get(`/trabajadores/${id}`);
export const create = (data) => api.post("/trabajadores", data);
export const update = (id, data) => api.put(`/trabajadores/${id}`, data);
export const remove = (id) => api.delete(`/trabajadores/${id}`);
