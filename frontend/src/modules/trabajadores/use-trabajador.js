import { useEffect, useState } from "react";
import {
  create,
  get,
  list,
  findWorkerByDni,
  remove,
  update,
} from "./trabajadores.service";

export function useWorkers() {
  const [workers, setWorkers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refresh = async () => {
    const res = await list();
    setWorkers(res.data);
  };

  useEffect(() => {
    let active = true;

    list()
      .then((res) => active && setWorkers(res.data))
      .catch((err) => active && setError(err.message))
      .finally(() => active && setLoading(false));

    return () => {
      active = false;
    };
  }, []);

  const findWorker = async (dni) => {
    const res = await findWorkerByDni(dni);
    return res.data;
  };

  const getWorker = async (id) => {
    const res = await get(id);
    return res.data;
  };

  const saveWorker = async (id, data) => {
    if (id) await update(id, data);
    else await create(data);
    await refresh();
  };

  const removeWorker = async (id) => {
    await remove(id);
    await refresh();
  };

  return {
    workers,
    loading,
    error,
    getWorker,
    findWorker,
    saveWorker,
    removeWorker,
  };
}
