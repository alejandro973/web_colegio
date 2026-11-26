import { useEffect, useState } from "react";

interface Contacto {
  id: number;
  nombreCompleto: string;
  correo: string;
  mensaje: string;
  estado: string;
  fechaCreacion?: string;
}

function ListadoContactos() {
  const [contactos, setContactos] = useState<Contacto[]>([]);

  const cargarContactos = async () => {
    try {
      const respuesta = await fetch("http://localhost:8082/api/contactos");
      if (!respuesta.ok) {
        throw new Error("Error al consultar los contactos");
      }
      const datos: Contacto[] = await respuesta.json();
      setContactos(datos);
    } catch {
      alert("No se pudieron cargar los contactos");
    }
  };

  useEffect(() => {
    cargarContactos();
  }, []);

  const marcarAtendido = async (id: number) => {
    try {
      const respuesta = await fetch(`http://localhost:8082/api/contactos/${id}`, {
        method: "PUT",
      });
      if (!respuesta.ok) {
        throw new Error("Error al actualizar estado");
      }
      await cargarContactos();
    } catch {
      alert("No se pudo actualizar el estado del contacto");
    }
  };

  const eliminarContacto = async (id: number) => {
    const confirmar = window.confirm("¿Seguro que deseas eliminar este mensaje?");
    if (!confirmar) return;

    try {
      const respuesta = await fetch(`http://localhost:8082/api/contactos/${id}`, {
        method: "DELETE",
      });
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
      {contactos.map((contacto) => (
        <div className="card p-3 mb-3" key={contacto.id}>
          <h5>{contacto.nombreCompleto}</h5>
          <p className="mb-1">{contacto.correo}</p>
          <p className="mb-2">{contacto.mensaje}</p>
          <p className="mb-2">
            <strong>Estado:</strong> {contacto.estado}
          </p>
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
        </div>
      ))}
    </div>
  );
}

export default ListadoContactos;
