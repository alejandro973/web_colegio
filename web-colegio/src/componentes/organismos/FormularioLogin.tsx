import { useState } from "react";
import { guardarToken, type DatosSesion } from "../../utils/auth";

interface FormularioLoginProps {
  alIniciarSesion: (sesion: DatosSesion) => void;
}

function FormularioLogin({ alIniciarSesion }: FormularioLoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const manejarSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (cargando) return;

    setError("");

    if (username.trim() === "" || password.trim() === "") {
      setError("Debe ingresar su usuario o correo institucional y contraseña.");
      return;
    }

    setCargando(true);

    try {
      const respuesta = await fetch("http://localhost:8082/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username.trim(),
          password,
        }),
      });

      if (!respuesta.ok) {
        throw new Error("Credenciales inválidas");
      }

      const data = (await respuesta.json()) as { token?: string };
      if (!data.token) {
        throw new Error("Respuesta sin token");
      }

      const sesion = guardarToken(data.token);
      if (!sesion) {
        throw new Error("Token inválido");
      }

      setPassword("");
      alIniciarSesion(sesion);
    } catch {
      setError("Usuario o contraseña incorrectos.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <form onSubmit={manejarSubmit} noValidate>
      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <div className="mb-3">
        <label htmlFor="login-username" className="form-label">
          Usuario o correo institucional
        </label>
        <input
          id="login-username"
          type="text"
          className="form-control"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          autoComplete="username"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="login-password" className="form-label">
          Contraseña
        </label>
        <input
          id="login-password"
          type="password"
          className="form-control"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
        />
      </div>

      <button
        type="submit"
        className="btn btn-primary btn-lg w-100 mt-2"
        disabled={cargando}
      >
        {cargando ? "Ingresando..." : "Iniciar sesión"}
      </button>
    </form>
  );
}

export default FormularioLogin;