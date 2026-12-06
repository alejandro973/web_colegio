import { Link, useLocation, useNavigate } from 'react-router-dom';
import { cerrarSesion, obtenerSesionActual } from '../../utils/auth';

function Header() {
  useLocation();
  const navigate = useNavigate();
  const sesion = obtenerSesionActual();

  const manejarCerrarSesion = () => {
    cerrarSesion();
    navigate('/login');
  };

  const etiquetaRol =
    sesion?.rol === 'ROLE_ADMIN'
      ? 'Admin'
      : sesion?.rol === 'ROLE_FUNCIONARIO'
      ? 'Funcionario'
      : '';

  return (
    <>
      <header>
        <h1 className="titulo">
          Unidad Educativa Colegio Jesús de Nazaret <span>Página Oficial</span>
        </h1>
      </header>

      <div className="nav-bg">
        <nav className="navegacion-principal contenedor">
          <Link className="nav-enlace" to="/">
            Inicio
          </Link>
          <Link className="nav-enlace" to="/nosotros">
            Nosotros
          </Link>
          <Link className="nav-enlace" to="/contacto">
            Contacto
          </Link>

          {sesion ? (
            <>
              <Link className="nav-enlace" to="/ListarContactos">
                Mensajes
              </Link>
              <button
                type="button"
                onClick={manejarCerrarSesion}
                className="nav-enlace btn btn-link text-decoration-none"
              >
                Cerrar sesión {etiquetaRol ? `(${etiquetaRol})` : ''}
              </button>
            </>
          ) : (
            <Link className="nav-enlace" to="/login">
              Iniciar sesión
            </Link>
          )}
        </nav>
      </div>
    </>
  );
}

export default Header;