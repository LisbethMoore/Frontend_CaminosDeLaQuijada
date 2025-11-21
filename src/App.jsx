import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Descargar from './pages/Descargar';
import Jugar from './pages/Jugar';
import Personajes from './pages/Personajes';
import Jugabilidad from './pages/Jugabilidad';
import AdminPersonajes from "./pages/admin/AdminPersonajes";
import AdminSuscriptores from "./pages/admin/AdminSuscriptores.jsx";


export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/descargar" element={<Descargar />} />
        <Route path="/jugar" element={<Jugar />} />
        <Route path="/personajes" element={<Personajes />} />
        <Route path="/jugabilidad" element={<Jugabilidad />} />
        <Route path="/admin/personajes" element={<AdminPersonajes />} />
        <Route path="/admin/suscriptores" element={<AdminSuscriptores />} />

      </Routes>
    </Router>
  );
}
