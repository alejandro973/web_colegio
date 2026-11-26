interface TarjetaProps {
  titulo: string;
  imagen: string;
  texto: string;
}

function Tarjeta({ titulo, imagen, texto }: TarjetaProps) {
  return (
    <section className="tarjeta-servicio">
      <h3 className="tarjeta-titulo">{titulo}</h3>
      <img className="tarjeta-img" src={imagen} alt={titulo} />
      <p className="tarjeta-texto">{texto}</p>
    </section>
  );
}

export default Tarjeta;