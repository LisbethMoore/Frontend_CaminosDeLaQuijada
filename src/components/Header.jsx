import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header>
      <div className="container" style={{display:'flex',alignItems:'center',justifyContent:'space-between'}}>
        <h1>Mi Portafolio</h1>
        <nav style={{display:'flex', gap:'10px'}}>
          <Link to="/">Inicio</Link>
          <Link to="/proyectos">Proyectos</Link>
        </nav>
      </div>
    </header>
  );
}