import { useState } from "react";
import CampoFormulario from "../moleculas/CampoFormulario";

function FormularioContacto() {
  // Estados para guardar los datos del formulario
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [mensaje, setMensaje] = useState("");

  // Indica si la petición al backend está en curso
  const [enviando, setEnviando] = useState(false);

  // Valida los datos y los envía al backend en Spring Boot
  const manejarEnvio = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Evita recargar la página

    if (enviando) return;

    if (nombre.trim() === "") {
      alert("Debe ingresar su nombre");
      return;
    }

    if (correo.trim() === "") {
      alert("Debe ingresar su correo");
      return;
    }

    // Comprueba que el correo tenga un formato válido
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      alert("Ingrese un correo válido");
      return;
    }

    if (mensaje.trim() === "") {
      alert("Debe ingresar un mensaje");
      return;
    }

    setEnviando(true);

    try {
      const respuesta = await fetch("http://localhost:8082/api/contactos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nombreCompleto: nombre.trim(),
          correo: correo.trim(),
          mensaje: mensaje.trim(),
        }),
      });

      if (!respuesta.ok) {
        throw new Error(`Error HTTP ${respuesta.status}`);
      }

      alert("Mensaje guardado correctamente");
      setNombre("");
      setCorreo("");
      setMensaje("");
    } catch (error) {
      console.error("Error al enviar el contacto:", error);
      alert("No se pudo enviar el mensaje. Intente nuevamente.");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <form onSubmit={manejarEnvio} noValidate>
      <CampoFormulario
        etiqueta="Nombre completo"
        tipo="text"
        nombre="nombre"
        valor={nombre}
        alCambiar={setNombre}
      />

      <CampoFormulario
        etiqueta="Correo electrónico"
        tipo="email"
        nombre="correo"
        valor={correo}
        alCambiar={setCorreo}
      />

      <CampoFormulario
        etiqueta="Mensaje"
        tipo="text"
        nombre="mensaje"
        valor={mensaje}
        alCambiar={setMensaje}
      />

      <button
        type="submit"
        className="btn btn-primary mt-3"
        disabled={enviando}
      >
        {enviando ? "Enviando..." : "Enviar mensaje"}
      </button>
    </form>
  );
}

export default FormularioContacto;
