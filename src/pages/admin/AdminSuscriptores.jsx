import { useEffect, useState } from "react";
import "../../styles/admin.css";
import "../../styles/global.css";

export default function AdminSuscriptores() {

  const [isAdmin, setIsAdmin] = useState(false);
  const [lista, setLista] = useState([]);

  useEffect(() => {
    if (localStorage.getItem("isAdmin") === "true") {
      setIsAdmin(true);
    }
  }, []);

  useEffect(() => {
    if (!isAdmin) return;

    fetch("http://localhost:5000/api/suscriptores")
      .then(r => r.json())
      .then(d => setLista(d));
  }, [isAdmin]);

  const logout = () => {
    localStorage.removeItem("isAdmin");
    setIsAdmin(false);
  };

  if (!isAdmin) {
    return <p style={{ textAlign:"center", marginTop:"40px" }}>Acceso denegado</p>;
  }

  const enviarLanzamiento = async () => {
    await fetch("http://localhost:5000/api/suscriptores/lanzamiento", {
      method: "POST"
    });
    alert("Correos enviados a todos los suscriptores.");
  };

  return (
    <div className="admin-panel">

      <nav className="nav">
        <div className="container nav-container">
          <div className="brand">Administrador</div>

          <div className="menu">
            <a href="/admin/personajes" className="btn secondary">Volver</a>
            <button className="btn secondary" onClick={logout}>Cerrar sesión</button>
          </div>
        </div>
      </nav>

      <header className="admin-header">
        <h1>Correos suscritos</h1>

        <button className="btn primary" onClick={enviarLanzamiento}>
          Enviar aviso de lanzamiento
        </button>
      </header>

      <section className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Email</th>
              <th>Fecha</th>
            </tr>
          </thead>

          <tbody>
            {lista.map(s => (
              <tr key={s._id}>
                <td>{s.email}</td>
                <td>{new Date(s.fecha).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
