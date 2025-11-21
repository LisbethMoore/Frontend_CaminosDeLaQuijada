import { useState } from "react";
import "../styles/adlogin.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const iniciarSesion = async (e) => {
    e.preventDefault();
    setError("");

    const res = await fetch("http://localhost:5000/api/users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.message || "Credenciales incorrectas");
      return;
    }

    // Guardar token
    localStorage.setItem("token", data.token);

    // Redirigir al admin panel
    window.location.href = "/admin/personajes";
  };

  return (
    <div className="login-container">
      <form onSubmit={iniciarSesion} className="login-box">
        <h2>Iniciar Sesión</h2>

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

        {error && <p className="login-error">{error}</p>}

        <button className="btn primary" type="submit">
          Entrar
        </button>
      </form>
    </div>
  );
}
