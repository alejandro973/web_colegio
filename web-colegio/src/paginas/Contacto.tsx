import FormularioContacto from "../componentes/organismos/FormularioContacto";

function Contacto() {
  return (
    <main className="container mt-5" style={{ minHeight: "60vh" }}>
      <section aria-label="Formulario de contacto" className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-6">
          <div className="card shadow-sm p-4">
            <h2 className="mb-4 text-center">Formulario de contacto</h2>
            <FormularioContacto />
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contacto;