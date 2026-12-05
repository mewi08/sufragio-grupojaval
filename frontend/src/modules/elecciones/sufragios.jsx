import { Page } from "../../components/ui";

const trail = [{ to: "/", label: "Menú" }, { label: "Sufragio" }];

export default function Sufragios() {
  return (
    <Page
      title="Sufragios"
      subtitle="Realizar votación"
      route={trail}
    >
      {}
    </Page>
  );
}