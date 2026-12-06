import { Routes, Route } from 'react-router-dom';
import './index.css';

import Header from './componentes/organismos/Header';
import Footer from './componentes/organismos/Footer';
import Inicio from './paginas/Inicio';
import Nosotros from './paginas/Nosotros';
import Contacto from './paginas/Contacto';
import ListadoContactos from './paginas/ListadoContactos';
import Login from './paginas/Login';

function App() {
  return (
    <>
      <Header />
      
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/ListarContactos" element={<ListadoContactos />} />
        <Route path="/login" element={<Login />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;