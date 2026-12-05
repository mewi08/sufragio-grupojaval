import { Page } from "../../components/ui";

const trail = [{ to: "/", label: "Menú" }, { label: "Equipos" }];

export default function Equipos() {
  return (
    <Page
      title="Candidatos"
      subtitle="Lista de candidatos"
      route={trail}
    >
      {}
    </Page>
  );
}