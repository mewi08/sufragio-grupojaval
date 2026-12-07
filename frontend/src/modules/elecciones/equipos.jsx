import { useElections } from "./use-elecciones";
import { Page, CardCarousel, ItemCard } from "../../components/ui";
import { ElectionSelect } from "./select-elecciones";

const trail = [{ to: "/", label: "Menú" }, { label: "Equipos" }];

export default function Equipos() {
  const {
    elections,
    ideleccion,
    setIdeleccion,
    candidates,
    loading,
    error,
  } = useElections();

  const seleccionada = elections.find((e) => String(e.id) === String(ideleccion));

  return (
    <Page title="Equipos" subtitle="Lista de candidatos" route={trail}>

      <ElectionSelect
        elections={elections}
        value={ideleccion}
        onChange={setIdeleccion}
        disabled={loading}
      />
      {seleccionada && (
        <ItemCard
          title="Período de votación"
          details={[
            ["Fecha", seleccionada.fecha],
            ["Inicio", seleccionada.hora_inicio.slice(0, 5)],
            ["Fin", seleccionada.hora_fin.slice(0, 5)],
          ]}
        />
      )}

      {!ideleccion && <p>Elige una elección para ver sus candidatos.</p>}
      {loading && <p>Cargando…</p>}
      {error && <p>{error}</p>}

      {ideleccion && !loading && !error && candidates.length > 0 && (
        <CardCarousel>
          {candidates.map((c) => (
            <ItemCard
              key={c.id}
              title={c.candidato}
              description={c.slogan}
              content={
                <ul>
                  {c.propuestas.map((p) => (
                    <li key={p.id}>{p.descripcion}</li>
                  ))}
                </ul>
              }
            />
          ))}
        </CardCarousel>
      )}
    </Page>
  );
}
