import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { cerrarSesion, obtenerSesionActual } from "../utils/auth";

interface Contacto {
  id: number;
  nombreCompleto: string;
  correo: string;
  mensaje: string;
  estado: string;
  fechaCreacion?: string;
}

function ListadoContactos() {
  const navigate = useNavigate();
  const sesion = obtenerSesionActual();
  const esAdmin = sesion?.rol === "ROLE_ADMIN";

  const [contactos, setContactos] = useState<Contacto[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const manejarNoAutorizado = useCallback(() => {
    cerrarSesion();
    navigate("/login");
  }, [navigate]);

  const cargarContactos = useCallback(async () => {
    const sesionActual = obtenerSesionActual();
    if (!sesionActual?.token) {
      manejarNoAutorizado();
      return;
    }

    setCargando(true);
    setError("");

    try {
      const respuesta = await fetch("http://localhost:8082/api/contactos", {
        headers: {
          Authorization: `Bearer ${sesionActual.token}`,
        },
      });

      if (respuesta.status === 401 || respuesta.status === 403) {
        manejarNoAutorizado();
        return;
      }

      if (!respuesta.ok) {
        throw new Error("Error al consultar los contactos");
      }

      const datos: Contacto[] = await respuesta.json();
      setContactos(datos);
    } catch {
      setError("No se pudieron cargar los contactos.");
    } finally {
      setCargando(false);
    }
  }, [manejarNoAutorizado]);

  useEffect(() => {
    cargarContactos();
  }, [cargarContactos]);

  const marcarAtendido = async (id: number) => {
    const sesionActual = obtenerSesionActual();
    if (!sesionActual?.token) {
      manejarNoAutorizado();
      return;
    }

    if (!esAdmin) {
      alert("Solo un usuario ADMIN puede marcar contactos como atendidos.");
      return;
    }

    try {
      const respuesta = await fetch(`http://localhost:8082/api/contactos/${id}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${sesionActual.token}`,
        },
      });

      if (respuesta.status === 401) {
        manejarNoAutorizado();
        return;
      }

      if (respuesta.status === 403) {
        alert("No tienes permisos suficientes para realizar esta acción.");
        return;
      }

      if (!respuesta.ok) {
        throw new Error("Error al actualizar estado");
      }

      await cargarContactos();
    } catch {
      alert("No se pudo actualizar el estado del contacto");
    }
  };

  const eliminarContacto = async (id: number) => {
    const sesionActual = obtenerSesionActual();
    if (!sesionActual?.token) {
      manejarNoAutorizado();
      return;
    }

    if (!esAdmin) {
      alert("Solo un usuario ADMIN puede eliminar contactos.");
      return;
    }

    const confirmar = window.confirm("¿Seguro que deseas eliminar este mensaje?");
    if (!confirmar) return;

    try {
      const respuesta = await fetch(`http://localhost:8082/api/contactos/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${sesionActual.token}`,
        },
      });

      if (respuesta.status === 401) {
        manejarNoAutorizado();
        return;
      }

      if (respuesta.status === 403) {
        alert("No tienes permisos suficientes para eliminar contactos.");
        return;
      }

      if (!respuesta.ok) {
        throw new Error("Error al eliminar contacto");
      }

      await cargarContactos();
    } catch {
      alert("No se pudo eliminar el contacto");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Contactos recibidos</h2>

      {!esAdmin && sesion && (
        <div className="alert alert-info" role="alert">
          Sesión activa como <strong>Funcionario</strong>: tienes acceso de lectura. Las acciones de atender o eliminar están reservadas para <strong>ADMIN</strong>.
        </div>
      )}

      {cargando && <p className="text-muted">Cargando contactos...</p>}

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      {!cargando && !error && contactos.length === 0 && (
        <p className="text-muted">No hay contactos registrados.</p>
      )}

      {contactos.map((contacto) => (
        <div className="card p-3 mb-3" key={contacto.id}>
          <h5>{contacto.nombreCompleto}</h5>
          <p className="mb-1">{contacto.correo}</p>
          <p className="mb-2">{contacto.mensaje}</p>
          <p className="mb-2">
            <strong>Estado:</strong> {contacto.estado}
          </p>

          {esAdmin && (
            <div className="d-flex gap-2">
              {contacto.estado !== "ATENDIDO" && (
                <button
                  type="button"
                  className="btn btn-success btn-sm"
                  onClick={() => marcarAtendido(contacto.id)}
                >
                  Marcar ATENDIDO
                </button>
              )}
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => eliminarContacto(contacto.id)}
              >
                Eliminar
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default ListadoContactos;