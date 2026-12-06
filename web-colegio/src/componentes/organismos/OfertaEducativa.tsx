import Tarjeta from '../moleculas/Tarjeta';

function OfertaEducativa() {
  return (
    <section className="oferta-educativa">
      <h2 className="oferta-titulo">Oferta Educativa</h2>
      
      <Tarjeta 
        titulo="Niveles Académicos" 
        imagen="/img/NivelesEducativos.jpg" 
        texto="Brindamos un acompañamiento continuo en cada etapa del desarrollo de nuestros estudiantes. Nuestra oferta educativa abarca desde la Educación Inicial, donde estimulamos la curiosidad y la socialización, pasando por la Educación Básica para consolidar los conocimientos fundamentales, hasta llegar a la Educación Media, etapa en la que preparamos a los jóvenes para afrontar con éxito sus futuros desafíos universitarios y profesionales."
      />

      <Tarjeta 
        titulo="Formación y Valores" 
        imagen="/img/Valores.jpg" 
        texto="Inspirados en las enseñanzas de nuestro patrono, promovemos una educación basada en el amor, el respeto y la empatía. Nuestro compromiso trasciende la excelencia académica; nos dedicamos a formar ciudadanos íntegros, con un profundo sentido de la responsabilidad social y ética, capaces de liderar y transformar positivamente su entorno."
      />

      <Tarjeta 
        titulo="Actividades Extracurriculares" 
        imagen="/img/Deportes.jpg" 
        texto="Creemos firmemente en el desarrollo integral de los talentos. Por ello, complementamos la jornada escolar con una diversa oferta de actividades extracurriculares. A través de disciplinas deportivas, expresiones artísticas y proyectos de innovación, brindamos espacios para que cada estudiante pueda descubrir, explorar y potenciar sus verdaderas pasiones."
      />
    </section>
  );
}

export default OfertaEducativa;