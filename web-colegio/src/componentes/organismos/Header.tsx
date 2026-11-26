import { Link } from 'react-router-dom';

function Header() {
  return (
    <>
      <header>
        <h1 className="titulo"> Unidad Educativa Colegio Jesús de Nazaret <span>Página Oficial</span></h1>
      </header>
      
      <div className="nav-bg">
          <nav className="navegacion-principal contenedor">
              <Link className="nav-enlace" to="/">Inicio</Link>
              <Link className="nav-enlace" to="/nosotros">Nosotros</Link>
              <Link className="nav-enlace" to="/contacto">Contacto</Link>
              <Link className="nav-enlace" to="/ListarContactos">Mensajes</Link>
          </nav>
      </div>
    </>
  );
}

export default Header;