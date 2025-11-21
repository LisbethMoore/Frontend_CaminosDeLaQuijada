export default function CardProyecto({ titulo, descripcion, enlace }) {
  return (
    <div className="card">
      <h3>{titulo}</h3>
      <p>{descripcion}</p>
      <a href={enlace} target="_blank" rel="noreferrer">
        Ver más
      </a>
    </div>
  );
}