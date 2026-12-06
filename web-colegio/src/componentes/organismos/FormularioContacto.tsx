import { useState } from "react";
import CampoFormulario from "../moleculas/CampoFormulario";

interface ErroresFormulario {
  nombre?: string;
  correo?: string;
  mensaje?: string;
  general?: string;
}

function FormularioContacto() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [mensaje, setMensaje] = useState("");

  const [errores, setErrores] = useState<ErroresFormulario>({});
  const [exito, setExito] = useState("");
  const [enviando, setEnviando] = useState(false);

  const validarCampos = (): ErroresFormulario => {
    const nuevosErrores: ErroresFormulario = {};

    if (nombre.trim() === "") {
      nuevosErrores.nombre = "Debe ingresar su nombre completo.";
    } else if (nombre.trim().length < 2) {
      nuevosErrores.nombre = "El nombre debe tener al menos 2 caracteres.";
    }

    if (correo.trim() === "") {
      nuevosErrores.correo = "Debe ingresar su correo electrónico.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) {
      nuevosErrores.correo = "Ingrese un correo válido (ej.: nombre@correo.cl).";
    }

    if (mensaje.trim() === "") {
      nuevosErrores.mensaje = "Debe ingresar un mensaje o consulta.";
    }

    return nuevosErrores;
  };

  const manejarEnvio = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (enviando) return;

    setExito("");
    const erroresDetectados = validarCampos();
    setErrores(erroresDetectados);

    if (Object.keys(erroresDetectados).length > 0) {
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

      setErrores({});
      setExito("Mensaje guardado correctamente.");
      setNombre("");
      setCorreo("");
      setMensaje("");
    } catch (error) {
      console.error("Error al enviar el contacto:", error);
      setErrores({
        general: "No se pudo enviar el mensaje. Intente nuevamente.",
      });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <form onSubmit={manejarEnvio} noValidate>
      {exito && (
        <div className="alert alert-success" role="status">
          {exito}
        </div>
      )}

      {errores.general && (
        <div className="alert alert-danger" role="alert">
          {errores.general}
        </div>
      )}

      <CampoFormulario
        etiqueta="Nombre completo"
        tipo="text"
        nombre="nombre"
        valor={nombre}
        alCambiar={(valor) => {
          setNombre(valor);
          if (errores.nombre) {
            setErrores((prev) => ({ ...prev, nombre: undefined }));
          }
        }}
        error={errores.nombre}
        autoComplete="name"
        sugerencia="Ingrese nombre y apellido."
      />

      <CampoFormulario
        etiqueta="Correo electrónico"
        tipo="email"
        nombre="correo"
        valor={correo}
        alCambiar={(valor) => {
          setCorreo(valor);
          if (errores.correo) {
            setErrores((prev) => ({ ...prev, correo: undefined }));
          }
        }}
        error={errores.correo}
        autoComplete="email"
        sugerencia="Ejemplo: apoderado@colegio.cl"
      />

      <CampoFormulario
        etiqueta="Mensaje"
        tipo="text"
        nombre="mensaje"
        valor={mensaje}
        alCambiar={(valor) => {
          setMensaje(valor);
          if (errores.mensaje) {
            setErrores((prev) => ({ ...prev, mensaje: undefined }));
          }
        }}
        error={errores.mensaje}
        autoComplete="off"
        sugerencia="Escriba su consulta o motivo de contacto."
        multilinea
        filas={5}
      />

      <button
        type="submit"
        className="btn btn-primary btn-lg py-3 mt-3 w-100"
        disabled={enviando}
      >
        {enviando ? "Enviando..." : "Enviar mensaje"}
      </button>
    </form>
  );
}

export default FormularioContacto;