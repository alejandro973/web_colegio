import { useNavigate } from "react-router-dom";
import FormularioLogin from "../componentes/organismos/FormularioLogin";
import type { DatosSesion } from "../utils/auth";

function Login() {
  const navigate = useNavigate();

 const manejarLoginExitoso = (_sesion: DatosSesion) => {
  navigate("/ListarContactos");
};

  return (
    <main className="py-5">
      <section className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-5">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4 p-md-5">
                <h1 className="h3 mb-2 text-center">Acceso Institucional</h1>
                <p className="text-muted text-center mb-4">
                  Ingrese con su cuenta para gestionar los mensajes de contacto.
                </p>

                <FormularioLogin alIniciarSesion={manejarLoginExitoso} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Login;