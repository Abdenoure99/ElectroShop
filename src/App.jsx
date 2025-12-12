import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import VentesList from "./pages/VentesList";
import AjouterVente from "./pages/AjouterVente";
import ModifierVente from "./pages/ModifierVente";
import Header from "./components/Header";

function App() {
  return (
    <Router>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/ventes" element={<VentesList />} />
          <Route path="/ventes/ajouter" element={<AjouterVente />} />
          <Route path="/ventes/modifier/:id" element={<ModifierVente />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
