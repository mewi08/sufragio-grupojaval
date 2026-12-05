import { Page } from "../../components/ui";

const trail = [{ label: "Menú"}];

export default function Panel() {
  return (
    <Page
      title="Inicio"
      subtitle="Resultado de Sufragios"
      route={trail}
    >
      {}
    </Page>
  );
}