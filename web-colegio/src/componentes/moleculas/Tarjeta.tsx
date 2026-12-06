interface TarjetaProps {
  titulo: string;
  imagen: string;
  texto: string;
}

function Tarjeta({ titulo, imagen, texto }: TarjetaProps) {
  return (
    <article className="tarjeta-servicio">
      <h3 className="tarjeta-titulo">{titulo}</h3>
      <img className="tarjeta-img" src={imagen} alt={titulo} />
      <p className="tarjeta-texto">{texto}</p>
    </article>
  );
}

export default Tarjeta;