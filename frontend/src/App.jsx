import { Route, Routes } from "react-router-dom";
import AppLayout from "./components/layout/app-layout";
import Panel from "./modules/panel/home";
import Workers from "./modules/trabajadores/trabajadores";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Panel />} />
        <Route path="/trabajadores" element={<Workers />} />
      </Route>
    </Routes>
  );
}
