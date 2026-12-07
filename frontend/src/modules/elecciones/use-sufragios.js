import { useEffect, useState } from "react";
import { getActiveElection, getCandidates, registerVote } from "./elecciones.service";

export function useSufragio(dni) {
  const [eleccion, setEleccion] = useState(null);
  const [candidatos, setCandidatos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");

  useEffect(() => {
    getActiveElection(dni)
      .then(async (res) => {
        setEleccion(res.data);
        const resCandidatos = await getCandidates(res.data.id);
        setCandidatos(resCandidatos.data);
      })
      .catch((err) => {
        if (err.status !== 404) setError(err.message);
      })
      .finally(() => setLoading(false));
  }, [dni]);

  const votar = async (dni, idcandidato) => {
    setError("");
    try {
      const result = await registerVote({ dni, idcandidato });
      setMensaje(result.message);
    } catch (err) {
      setError(err.message);
      return;
    }
  };

  return { eleccion, candidatos, loading, error, mensaje, votar };
}