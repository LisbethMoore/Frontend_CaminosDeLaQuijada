import { useEffect, useState } from "react";
import "../styles/personajes.css";
import "../styles/global.css";

export default function Personajes() {
  const [personajes, setPersonajes] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/personajes")
      .then(res => res.json())
      .then(data => {
        console.log("Personajes recibidos:", data);
        setPersonajes(data);
        setCargando(false);
      })
      .catch(err => {
        console.error("Error cargando personajes:", err);
        setCargando(false);
      });
  }, []);

  if (cargando) {
    return <p className="estado-carga">Cargando personajes...</p>;
  }

  return (
    <>
      <nav className="nav">
        <div className="container nav-container">
          <div className="brand">Los Caminos De La Quijada</div>
          <div className="menu">
            <a href="/">Inicio</a>
            <a href="/personajes" className="active">Personajes</a>
            <a href="/jugabilidad">Jugabilidad</a>
            <a href="/descargar">Descargar</a>
            <a href="/jugar" className="btn primary">Jugar</a>
          </div>
        </div>
      </nav>

      <header className="personajes-header">
        <h1>Personajes</h1>
        <p className="muted">Conoce a los personajes clave del universo de Quijada.</p>
      </header>

      <section className="personajes">
        {personajes.length === 0 && (
          <p className="estado-vacio">Aún no hay personajes registrados.</p>
        )}

        <div className="personajes-grid">
          {personajes.map(p => (
            <article key={p._id} className="personaje-card">

              {p.imagen ? (
                <img
                  src={`http://localhost:5000/uploads/${p.imagen}`}
                  alt={p.nombre}
                  className="personaje-img"
                />
              ) : (
                <div className="placeholder">Imagen pendiente</div>
              )}

              <div>
                <h2>{p.nombre}</h2>

                {p.rol && (
                  <h3 className="personaje-rol">{p.rol.toUpperCase()}</h3>
                )}

                <p>{p.descripcion}</p>
              </div>

            </article>
          ))}
        </div>
      </section>
      
      <footer className="footer">
        <div className="container center">
          © 2025 Los Caminos de la Quijada — Proyecto académico
        </div>
      </footer>
    </>
  );
}
