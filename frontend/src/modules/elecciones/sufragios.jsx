import { useRef, useState } from "react";
import { Page, Alert, Card, ConfirmDialog } from "../../components/ui";
import { ItemCard } from "../../components/ui/item-card";
import { useSufragio } from "./use-sufragios";
import { useWorkers } from "../trabajadores/use-trabajador";

const trail = [{ to: "/", label: "Menú" }, { label: "Sufragio" }];

export default function Sufragios() {
  const inputRef = useRef(null);

  const [dni, setDni] = useState("");
  const [trabajador, setTrabajador] = useState(null);
  const [candidatoElegido, setCandidatoElegido] = useState(null);
  const [buscando, setBuscando] = useState(false);
  const [errorBusqueda, setErrorBusqueda] = useState("");

  const { findWorker } = useWorkers();

  const {
    eleccion,
    candidatos,
    loading,
    error,
    mensaje,
    votar,
    buscarEleccion,
  } = useSufragio();

  const handleSearch = async (e) => {
    e.preventDefault();

    const value = dni.trim();

    if (!value) {
      setErrorBusqueda("Escribe tu número de DNI");
      inputRef.current.focus();
      return;
    }

    setBuscando(true);
    setErrorBusqueda("");
    setTrabajador(null);

    try {
      const data = await findWorker(value);

      setTrabajador({ ...data, dni: value });

      await buscarEleccion(value);
    } catch (err) {
      setErrorBusqueda(err.message);
      setTrabajador(null);
    } finally {
      setBuscando(false);
    }
  };

  const handleVote = async (idcandidato) => {
    const ok = await votar(trabajador.dni, idcandidato);

    if (ok) {
      setTrabajador(null);
      setDni("");
      setCandidatoElegido(null);
    }
  };

  const confirmarVoto = async () => {
    const id = candidatoElegido.id;
    setCandidatoElegido(null);

    const ok = await handleVote(id);
  };

  if (buscando || loading) {
    return (
      <Page title="Sufragios" route={trail}>
        <p>Cargando...</p>
      </Page>
    );
  }
  console.log({ buscando, loading });
  return (
    <Page title="Sufragios" subtitle="Realizar votación" route={trail}>
      {mensaje && <Alert type="success">{mensaje}</Alert>}
      {errorBusqueda && <Alert type="error">{errorBusqueda}</Alert>}
      {error && <Alert type="error">{error}</Alert>}

      {!trabajador && (
        <form className="form" onSubmit={handleSearch} noValidate>
          <div className="form-field">
            <label className="form-label" htmlFor="dni">
              Número de DNI
            </label>

            <input
              id="dni"
              ref={inputRef}
              className="form-input"
              autoComplete="off"
              inputMode="numeric"
              maxLength={8}
              value={dni}
              onChange={(e) => setDni(e.target.value)}
              autoFocus
            />
          </div>

          <button type="submit" className="btn btn-primary" disabled={buscando}>
            {buscando ? "Buscando..." : "Buscar"}
          </button>
        </form>
      )}

      {trabajador && eleccion && (
        <Card
          title={`Hola, ${trabajador.nombre}`}
          subtitle={eleccion.descripcion}
        >
          <div className="sufragio-candidatos">
            {candidatos.map((c) => (
              <button
                key={c.id}
                type="button"
                className="candidato-btn"
                onClick={() => setCandidatoElegido(c)}
              >
                <span className="candidato-btn-nombre">{c.candidato}</span>
                <span className="candidato-btn-slogan">{c.slogan}</span>
              </button>
            ))}
          </div>
        </Card>
      )}

      <ConfirmDialog
        open={candidatoElegido !== null}
        title="Confirmar voto"
        loading={loading}
        error={error}
        loadingText="Registrando voto..."
        confirmText="Sí, votar"
        onConfirm={confirmarVoto}
        onCancel={() => setCandidatoElegido(null)}
      >
        {candidatoElegido && (
          <p>
            ¿Seguro que quieres votar por {candidatoElegido.candidato}? Esta
            acción no se puede deshacer.
          </p>
        )}
      </ConfirmDialog>
    </Page>
  );
}
