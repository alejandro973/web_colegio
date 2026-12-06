function SeccionNosotros() {
  return (
    <div className="contenedor seccion-nosotros">
      <section className="historia">
        <h2 className="nosotros-titulo">Nuestra Historia</h2>
        <div className="historia-contenido">
          <p>
            Fundada en el corazón de Santiago de Chile, la Unidad Educativa Colegio Jesús de Nazaret nació del profundo deseo de ofrecer a la comunidad un espacio donde la excelencia académica y la formación humana caminaran de la mano. A lo largo de nuestros años de trayectoria, hemos crecido junto a cientos de familias, adaptándonos a los desafíos del mundo moderno sin perder de vista nuestras raíces y principios fundamentales. Hoy, somos una institución consolidada que mira hacia el futuro, orgullosa de las generaciones de jóvenes que han pasado por nuestras aulas.
          </p>
          <img src="/img/jesus de nazaret.jpg" alt="Historia del Colegio" className="historia-img" />
        </div>
      </section>

      <section className="mision-vision">
        <article className="tarjeta-filosofia">
          <h3>Nuestra Misión</h3>
          <p>
            Nuestra misión es formar integralmente a niños y jóvenes a través de una educación de calidad, cimentada en los valores cristianos del amor, la solidaridad y el respeto. Nos comprometemos a brindar un ambiente seguro e inclusivo, donde cada estudiante pueda desarrollar al máximo sus habilidades cognitivas, emocionales y sociales, preparándolos para ser ciudadanos críticos, responsables y comprometidos con el bienestar de la sociedad.
          </p>
        </article>

        <article className="tarjeta-filosofia">
          <h3>Nuestra Visión</h3>
          <p>
            Aspiramos a ser reconocidos como una institución educativa de referencia en la región, destacando por nuestra innovación pedagógica, la excelencia de nuestro equipo docente y la sólida formación ética de nuestros egresados. Queremos ser una comunidad escolar dinámica que inspire a sus estudiantes a ser líderes transformadores y constructores de un mundo más justo y humano.
          </p>
        </article>
      </section>

      <section className="valores-institucionales">
        <h2 className="nosotros-titulo">Nuestros Valores</h2>
        <div className="valores-grid">
          <article className="valor-item">
            <h3>Fe y Ética</h3>
            <p>Fomentamos el crecimiento espiritual, la honestidad y el respeto como bases de la convivencia diaria.</p>
          </article>
          <article className="valor-item">
            <h3>Excelencia</h3>
            <p>Promovemos el pensamiento crítico, la innovación y el esfuerzo constante para alcanzar el máximo potencial.</p>
          </article>
          <article className="valor-item">
            <h3>Solidaridad</h3>
            <p>Inculcamos el servicio al prójimo y la empatía para formar ciudadanos que aporten positivamente a la sociedad.</p>
          </article>
        </div>
      </section>
    </div>
  );
}

export default SeccionNosotros;