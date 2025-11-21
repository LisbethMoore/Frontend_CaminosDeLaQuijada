import { useEffect, useState } from "react";
import "../../styles/admin.css";
import "../../styles/global.css";

export default function AdminPersonajes() {

  // -------- LOGIN INTERNO (OPCIÓN B) --------
  const [isAdmin, setIsAdmin] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // -------- CRUD STATE --------
  const [personajes, setPersonajes] = useState([]);
  const [cargando, setCargando] = useState(true);

  const [mostrarModalCrear, setMostrarModalCrear] = useState(false);
  const [mostrarModalEditar, setMostrarModalEditar] = useState(false);
  const [personajeEditando, setPersonajeEditando] = useState(null);

  const [nombre, setNombre] = useState("");
  const [rol, setRol] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [imagenFile, setImagenFile] = useState(null);

  const [errorForm, setErrorForm] = useState(null);
  const [enviando, setEnviando] = useState(false);

  // Mantener sesión si ya había iniciado
  useEffect(() => {
    if (localStorage.getItem("isAdmin") === "true") {
      setIsAdmin(true);
    }
  }, []);

  // Cargar personajes si es admin
  useEffect(() => {
    if (!isAdmin) return;

    fetch("http://localhost:5000/api/personajes")
      .then((res) => res.json())
      .then((data) => {
        setPersonajes(data);
        setCargando(false);
      })
      .catch((err) => console.error("Error cargando personajes:", err));
  }, [isAdmin]);

  // -------- LOGIN INTERNO --------
  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError("");

    const adminEmail = "admin@quijada.com";
    const adminPassword = "123456"; // contraseña para entrar

    if (email === adminEmail && password === adminPassword) {
      localStorage.setItem("isAdmin", "true");
      setIsAdmin(true);
    } else {
      setLoginError("Credenciales incorrectas");
    }
  };

  // -------- LOGOUT --------
  const logout = () => {
    localStorage.removeItem("isAdmin");
    setIsAdmin(false);
  };

  // -------- LOGIN VIEW --------
  if (!isAdmin) {
    return (
      <div className="admin-login">
        <div className="admin-login-card">
          <h2>Acceso de Administrador</h2>

          <form onSubmit={handleLogin}>
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <label>Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            {loginError && <p className="form-error">{loginError}</p>}

            <button className="btn primary">Entrar</button>
          </form>
        </div>
      </div>
    );
  }

  // -------- LOADING --------
  if (cargando) return <p className="cargando">Cargando...</p>;

  // -------- CREAR PERSONAJE --------
  const crearPersonaje = async (e) => {
    e.preventDefault();
    setErrorForm(null);

    if (!nombre || !rol || !descripcion) {
      setErrorForm("Todos los campos son obligatorios.");
      return;
    }
    if (!imagenFile) {
      setErrorForm("Debes subir una imagen.");
      return;
    }

    try {
      setEnviando(true);
      const formData = new FormData();
      formData.append("nombre", nombre);
      formData.append("rol", rol);
      formData.append("descripcion", descripcion);
      formData.append("imagen", imagenFile);

      const res = await fetch("http://localhost:5000/api/personajes", {
        method: "POST",
        body: formData,
      });

      const nuevo = await res.json();
      setPersonajes([...personajes, nuevo]);
      setMostrarModalCrear(false);
    } finally {
      setEnviando(false);
    }
  };

  // -------- ACTUALIZAR PERSONAJE --------
  const actualizarPersonaje = async (e) => {
    e.preventDefault();
    setErrorForm(null);

    try {
      const formData = new FormData();
      formData.append("nombre", nombre);
      formData.append("rol", rol);
      formData.append("descripcion", descripcion);

      if (imagenFile) formData.append("imagen", imagenFile);

      const res = await fetch(
        `http://localhost:5000/api/personajes/${personajeEditando._id}`,
        {
          method: "PUT",
          body: formData,
        }
      );

      const actualizado = await res.json();
      setPersonajes(
        personajes.map((p) =>
          p._id === actualizado._id ? actualizado : p
        )
      );

      setMostrarModalEditar(false);

    } catch (err) {
      console.error(err);
    }
  };

  // -------- ELIMINAR PERSONAJE --------
  const eliminarPersonaje = async (id) => {
    if (!confirm("¿Seguro?")) return;

    await fetch(`http://localhost:5000/api/personajes/${id}`, { method: "DELETE" });
    setPersonajes(personajes.filter((p) => p._id !== id));
  };


  // -------- PANEL PRINCIPAL --------
  return (
    <div className="admin-panel">

      <nav className="nav">
        <div className="container nav-container">
          <div className="brand">Administrador</div>
          <div className="menu">

            <a href="/admin/personajes" className="btn secondary">
              Personajes
            </a>

            <a href="/admin/suscriptores" className="btn secondary">
              Ver suscriptores
            </a>

            <button className="btn secondary" onClick={logout}>
              Cerrar sesión
            </button>

          </div>
        </div>
      </nav>

      <header className="admin-header">
        <h1>Panel de Gestión de Personajes</h1>
        <button
          className="btn primary"
          onClick={() => {
            setNombre("");
            setRol("");
            setDescripcion("");
            setImagenFile(null);
            setMostrarModalCrear(true);
          }}
        >
          + Crear personaje
        </button>
      </header>

      <section className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Imagen</th>
              <th>Nombre</th>
              <th>Rol</th>
              <th>Descripción</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {personajes.map((p) => (
              <tr key={p._id}>
                <td>
                  <img
                    src={`http://localhost:5000/uploads/${p.imagen}`}
                    alt={p.nombre}
                    className="admin-img"
                  />
                </td>

                <td>{p.nombre}</td>
                <td>{p.rol}</td>
                <td>{p.descripcion}</td>

                <td>
                  <button
                    className="btn-edit"
                    onClick={() => {
                      setPersonajeEditando(p);
                      setNombre(p.nombre);
                      setRol(p.rol);
                      setDescripcion(p.descripcion);
                      setImagenFile(null);
                      setMostrarModalEditar(true);
                    }}
                  >
                    Editar
                  </button>

                  <button
                    className="btn-delete"
                    onClick={() => eliminarPersonaje(p._id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* MODAL CREAR */}
      {mostrarModalCrear && (
        <div className="modal-admin">
          <div className="modal-content-admin">
            <h2>Crear personaje</h2>

            {errorForm && <p className="error-text">{errorForm}</p>}

            <form onSubmit={crearPersonaje}>
              <label>Nombre</label>
              <input value={nombre} onChange={(e) => setNombre(e.target.value)} />

              <label>Rol</label>
              <input value={rol} onChange={(e) => setRol(e.target.value)} />

              <label>Descripción</label>
              <textarea
                rows="4"
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
              />

              <label>Imagen</label>
              <input type="file" onChange={(e) => setImagenFile(e.target.files[0])} />

              <div className="modal-buttons">
                <button className="btn primary" disabled={enviando}>
                  {enviando ? "Guardando..." : "Guardar"}
                </button>

                <button
                  type="button"
                  className="btn secondary"
                  onClick={() => setMostrarModalCrear(false)}
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL EDITAR */}
      {mostrarModalEditar && (
        <div className="modal-admin">
          <div className="modal-content-admin">
            <h2>Editar personaje</h2>

            {errorForm && <p className="error-text">{errorForm}</p>}

            <form onSubmit={actualizarPersonaje}>
              <label>Nombre</label>
              <input value={nombre} onChange={(e) => setNombre(e.target.value)} />

              <label>Rol</label>
              <input value={rol} onChange={(e) => setRol(e.target.value)} />

              <label>Descripción</label>
              <textarea
                rows="4"
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
              />

              <label>Imagen (opcional)</label>
              <input type="file" onChange={(e) => setImagenFile(e.target.files[0])} />

              <div className="modal-buttons">
                <button className="btn primary">Actualizar</button>

                <button
                  type="button"
                  className="btn secondary"
                  onClick={() => setMostrarModalEditar(false)}
                >
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
