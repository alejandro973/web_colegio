import Hero from '../componentes/organismos/Hero';
import OfertaEducativa from '../componentes/organismos/OfertaEducativa';
import Instalaciones from '../componentes/organismos/Instalaciones';

function Inicio() {
  return (
    <main>
      <Hero />
      <OfertaEducativa />
      <Instalaciones />
    </main>
  );
}

export default Inicio;