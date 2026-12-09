import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useElections } from "../elecciones/use-elecciones";
import { Page, Alert, Card } from "../../components/ui";
import { ElectionSelect } from "../elecciones/select-elecciones";

const trail = [{ label: "Menú" }];

export default function Panel() {
  const { elections, ideleccion, setIdeleccion, electionResults, loading, error } = useElections();

  const datos = electionResults.map((e) => {
    const partes = e.candidato.split(" ");

    return {
      nombre: `${partes[0]} ${partes.slice(-2).join(" ")}`,
      votos: Number(e.votos),
    };
  });

  return (
    <Page title="Inicio" subtitle="Resultado de Sufragios" route={trail}>
      <ElectionSelect
        elections={elections}
        value={ideleccion}
        onChange={setIdeleccion}
        disabled={loading}
      />

      {error && <Alert type="error">{error}</Alert>}

      {ideleccion && !loading && datos.length > 0 && (
        <Card title="Votos por candidato">
          <div style={{ width: "100%", height: 320 }}>
            <ResponsiveContainer>
              <BarChart data={datos}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="nombre" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="votos" fill="var(--primary)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      )}
    </Page>
  );
}
 