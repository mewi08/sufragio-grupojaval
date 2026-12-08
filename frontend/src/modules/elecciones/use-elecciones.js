import { useEffect, useState } from "react";
import { getElections, getCandidates, getElectionResults } from "./elecciones.service";

export function useElections() {
  const [elections, setElections] = useState([]);
  const [ideleccion, setIdeleccion] = useState("");
  const [candidates, setCandidates] = useState([]);
  const [electionResults, setElectionResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getElections()
      .then((res) => setElections(res.data))
      .catch((err) => {
        if (err.status !== 404) setError(err.message);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!ideleccion) {
      setCandidates([]);
      setElectionResults([]);
      return;
    }

    setError("");
    setLoading(true);

    Promise.all([getCandidates(ideleccion), getElectionResults(ideleccion)])
      .then(([resCandidates, resResults]) => {
        setCandidates(resCandidates.data);
        setElectionResults(resResults.data);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [ideleccion]);

  return {
    elections,
    ideleccion,
    setIdeleccion,
    candidates,
    electionResults,
    loading,
    error,
  };
}