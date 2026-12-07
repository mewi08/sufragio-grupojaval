import { useElections } from "../elecciones/use-elecciones";
import { Page } from "../../components/ui";
import { ElectionSelect } from "../elecciones/select-elecciones";

const trail = [{ label: "Menú" }];

export default function Panel() {
  const { elections, ideleccion, setIdeleccion, loading } = useElections();
  return (
    <Page title="Inicio" subtitle="Resultado de Sufragios" route={trail}>
      <ElectionSelect
        elections={elections}
        value={ideleccion}
        onChange={setIdeleccion}
        disabled={loading}
      />
    </Page>
  );
}
 