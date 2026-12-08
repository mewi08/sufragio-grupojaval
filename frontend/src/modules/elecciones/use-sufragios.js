import { useState } from "react";
import {
  getActiveElection,
  getCandidates,
  registerVote,
} from "./elecciones.service";

export function useSufragio() {
  const [eleccion, setEleccion] = useState(null);
  const [candidatos, setCandidatos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  const buscarEleccion = async (dni) => {
    setLoading(true);

    try {
      const res = await getActiveElection(dni);
      setEleccion(res.data);

      const resCandidatos = await getCandidates(res.data.id);
      setCandidatos(resCandidatos.data);
    } catch (err) {
      setEleccion(null);
      setCandidatos([]);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const votar = async (dni, idcandidato) => {
    setLoading(true);
    setError("");

    try {
      const res = await registerVote({ dni, idcandidato });
      setMensaje(res.message);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setLoading(false);
    }
  };

  return {
    eleccion,
    candidatos,
    loading,
    error,
    mensaje,
    votar,
    buscarEleccion,
  };
}
