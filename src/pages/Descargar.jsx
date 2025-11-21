import '../styles/descargar.css';
import '../styles/global.css'; 

export default function Descargar() {
  return (
    <>
      {/* NAV */}
      <nav className="nav">
        <div className="container nav-container">
          <div className="brand">Los Caminos De La Quijada</div>
          <div className="menu">
            <a href="/">Inicio</a>
            <a href="/personajes">Personajes</a>
            <a href="/jugabilidad">Jugabilidad</a>
            <a href="/descargar" className="active">Descargar</a>
            <a href="/jugar" className="btn primary">Jugar</a>
          </div>
        </div>
      </nav>

      {/* HERO DE DESCARGA */}
      <section className="download-hero">
        <h1>¡Prepárate para la Aventura!</h1>
        <p>
          Embárcate en un viaje increible.
          <br />¡Descarga Los Caminos de la Quijada y forja tu destino!
        </p>
        <a 
  href="/historia.pdf" 
  download 
  className="btn download-btn"
>
  Descargar los Caminos de la Quijad (Windows)
</a>

      </section>

      {/* REQUISITOS */}
      <section className="container requisitos">
        <h2>Requisitos del Sistema</h2>
        <div className="grid">
          <div className="card">
            <h3>Mínimos</h3>
            <ul>
              <li><strong>Sistema Operativo:</strong> Windows 10 (64-bit)</li>
              <li><strong>Procesador:</strong> Intel Core i3 o equivalente AMD</li>
              <li><strong>Memoria:</strong> 4 GB RAM</li>
              <li><strong>Gráficos:</strong> Intel HD Graphics 4000 o superior</li>
              <li><strong>Almacenamiento:</strong> 2 GB disponibles</li>
            </ul>
          </div>

          <div className="card">
            <h3>Recomendados</h3>
            <ul>
              <li><strong>Sistema Operativo:</strong> Windows 10/11 (64-bit)</li>
              <li><strong>Procesador:</strong> Intel Core i5 o Ryzen 5</li>
              <li><strong>Memoria:</strong> 8 GB RAM</li>
              <li><strong>Gráficos:</strong> NVIDIA GTX 1050 o superior</li>
              <li><strong>Almacenamiento:</strong> 4 GB disponibles</li>
            </ul>
          </div>
        </div>
      </section>

      {/* INSTRUCCIONES */}
      <section className="container instrucciones">
        <h2>Instrucciones de Instalación</h2>
        <ol>
          <li>
            <strong>Descargar:</strong> Haz clic en el botón “Descargar Los Caminos de la Quijada (Windows)” para obtener el instalador.
          </li>
          <li>
            <strong>Ejecutar:</strong> Abre el archivo descargado (.exe) para iniciar la instalación.
          </li>
          <li>
            <strong>Seguir:</strong> Acepta los términos y selecciona una carpeta de instalación.
          </li>
          <li>
            <strong>Instalar:</strong> Espera a que finalice el proceso de instalación.
          </li>
          <li>
            <strong>Jugar:</strong> Abre Los Caminos de la Quijada desde tu escritorio y comienza tu aventura.
          </li>
        </ol>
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
