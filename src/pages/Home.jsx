import '../styles/home.css'; // tu estilo principal
import '../styles/global.css';  // estilos específicos (si los usas)

export default function Home() {
  return (
    <>
      {/* NAV */}
      <nav className="nav">
        <div className="container nav-container">
          <div className="brand">LOS CAMINOS DE LA QUIJADA</div>
          <div className="menu">
            <a href="/" className="active">Inicio</a>
            <a href="/personajes">Personajes</a>
            <a href="/jugabilidad">Jugabilidad</a>
            <a href="/descargar">Descargar</a>
            <a href="/jugar" className="btn primary">Jugar</a>
          </div>
        </div>
      </nav>

      {/* CONTENIDO PRINCIPAL */}
      <section className="hero">
        <div className="hero-content">
          <h1>LOS CAMINOS DE LA QUIJADA</h1>
          <h2>TEJE TU DESTINO</h2>
          <p>
            Un viaje épico a través de un mundo lleno de obstaculos.
          </p>

          <div className="hero-buttons">
            <a href="/descargar" className="btn red">Descargar Juego</a>
            <a href="/jugar" className="btn yellow">Jugar Ahora</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container center">
          © 2025 Los Caminos de la Quijada — Proyecto académico
        </div>
      </footer>
    </>
  );
}
