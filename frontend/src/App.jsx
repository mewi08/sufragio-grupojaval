import { Route, Routes } from "react-router-dom";
import Workers from "./modules/trabajadores/trabajadores";

export default function App() {
  return (
    <Routes>
      <Route path="/trabajadores" element={<Workers/>}/>
    </Routes>
  );
}
