import { callApi } from "../../api/request";

export const getElections = () => callApi.get("/elecciones");
export const getCandidates = (ideleccion) => callApi.get(`/elecciones/${ideleccion}/candidatos`);
export const getElectionResults = (ideleccion) => callApi.get(`/elecciones/${ideleccion}/resultados`);
export const getActiveElection = (dni) => callApi.get(`/elecciones/activa/${dni}`);
export const registerVote = (data) => callApi.post("/elecciones/votar", data);