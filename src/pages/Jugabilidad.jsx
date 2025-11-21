import '../styles/global.css';
import '../styles/jugabilidad.css';

export default function Jugabilidad() {
  return (
    <>
      <nav className="nav">
        <div className="container nav-container">
          <div className="brand">Los Caminos De La Quijada</div>
          <div className="menu">
            <a href="/">Inicio</a>
            <a href="/personajes">Personajes</a>
            <a href="/jugabilidad" className="active">Jugabilidad</a>
            <a href="/descargar">Descargar</a>
            <a href="/jugar" className="btn primary">Jugar</a>
          </div>
        </div>
      </nav>

      <section className="container jugabilidad">
        <h1>Jugabilidad de Los Caminos de la Quijada</h1>
        <p className="intro">
          Descubre un mundo donde lleno de obstaculos.  
          Aprende a dominar los controles, las habilidades y los misterios de esta aventura.
        </p>

        <div className="grid">
          <div className="texto">
            <h2>🎮 Controles Principales</h2>
            <p>
              El juego está diseñado para PC con teclado. Usa tus habilidades para explorar,
              combatir y resolver acertijos en el mundo pixelado de Chakana.
            </p>
            <ul className="controles">
              <li><strong>W, A, S, D:</strong> Mover al personaje</li>
              <li><strong>Flechas:</strong> Alternativa de movimiento</li>
              <li><strong>Espacio:</strong> Saltar o esquivar</li>
              <li><strong>E:</strong> Interactuar con objetos y personajes</li>
              <li><strong>P:</strong> Activar habilidad especial</li>
              <li><strong>1, 2, 3:</strong> Usar artefactos o habilidades equipadas</li>
              <li><strong>ESC:</strong> Menú de pausa</li>
            </ul>
          </div>

          
        </div>

        <div className="grid">
          <div className="texto">
            <h2>Combate</h2>
            <p>
              Enfréntate a criaturas.  
              Usa tus reflejos y poderes para esquivar, atacar y ejecutar combos.  
              Cada guardián tiene patrones únicos que desafían tu estrategia y sincronización.
            </p>
          </div>
          
        </div>

        <div className="grid invertida">
          <div className="texto">
            <h2>Progreso y Habilidades</h2>
            <p>
              Gana experiencia al completar misiones y derrotar enemigos.  
              Desbloquea nuevas habilidades.  
              Cada mejora abre posibilidades únicas de exploración y combate.
            </p>
          </div>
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
