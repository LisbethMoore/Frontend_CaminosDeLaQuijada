import '../styles/global.css';
import '../styles/jugar.css';
import { useState } from 'react';

export default function Jugar() {
  const [email, setEmail] = useState('');
  const [estado, setEstado] = useState(""); 
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || loading) return;

    setEstado("");       // 🟢 Evita mostrar mensajes anteriores
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/suscriptores/agregar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });

      const data = await res.json();
      console.log("Respuesta backend:", data);

      if (data.status === "ok") {
        setEstado("nuevo");
      } else if (data.status === "exists") {
        setEstado("existe");
      } else {
        setEstado("error");
      }

      setEmail("");
    } catch (error) {
      console.error("Error enviando correo:", error);
      setEstado("error");
    }

    setLoading(false);
  };

  return (
    <>
      <nav className="nav">
        <div className="container nav-container">
          <div className="brand">Los Caminos De La Quijada</div>
          <div className="menu">
            <a href="/">Inicio</a>
            <a href="/personajes">Personajes</a>
            <a href="/jugabilidad">Jugabilidad</a>
            <a href="/descargar">Descargar</a>
            <a href="/jugar" className="btn primary">Jugar</a>
          </div>
        </div>
      </nav>

      <section className="notificar container">
        <div className="panel">
          <h1>Sé el primero en enterarte</h1>
          <p>
            El juego aún no está disponible para descarga, pero puedes dejar tu correo y te avisaremos
            en cuanto el lanzamiento esté listo.
            Vive la experiencia completa de <strong>Los Caminos de la Quijada</strong> apenas se publique.
          </p>

          {estado === "" && (
            <form onSubmit={handleSubmit} className="formulario">
              <input
                type="email"
                placeholder="Ingresa tu correo electrónico"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <button 
                type="submit" 
                className="btn primary"
                disabled={loading}
              >
                {loading ? "Enviando..." : "Avisarme"}
              </button>
            </form>
          )}

          {estado === "nuevo" && (
            <div className="confirmacion">
              <h3>¡Gracias, viajero!</h3>
              <p>Tu correo ha sido registrado con éxito. Te avisaremos tan pronto el juego esté disponible.</p>
            </div>
          )}

          {estado === "existe" && (
            <div className="confirmacion">
              <h3>Ya formas parte del viaje</h3>
              <p>Ese correo ya estaba registrado. ¡Gracias por seguir la aventura!</p>
            </div>
          )}

          {estado === "error" && (
            <div className="confirmacion">
              <h3>Ups... ocurrió un problema</h3>
              <p>No se pudo registrar tu correo. Inténtalo otra vez más tarde.</p>
            </div>
          )}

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
