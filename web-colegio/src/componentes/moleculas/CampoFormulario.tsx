interface CampoFormularioProps {
  etiqueta: string;
  tipo: string;
  nombre: string;
  valor: string;
  alCambiar: (valor: string) => void;
  error?: string;
  autoComplete?: string;
  sugerencia?: string;
  multilinea?: boolean;
  filas?: number;
}

function CampoFormulario({
  etiqueta,
  tipo,
  nombre,
  valor,
  alCambiar,
  error,
  autoComplete = "off",
  sugerencia,
  multilinea = false,
  filas = 4,
}: CampoFormularioProps) {
  const claseInput = `form-control ${error ? "is-invalid" : ""}`;

  return (
    <div className="mb-3">
      <label htmlFor={nombre} className="form-label">
        {etiqueta}
      </label>

      {multilinea ? (
        <textarea
          id={nombre}
          name={nombre}
          rows={filas}
          value={valor}
          autoComplete={autoComplete}
          onChange={(e) => alCambiar(e.target.value)}
          className={claseInput}
        />
      ) : (
        <input
          id={nombre}
          name={nombre}
          type={tipo}
          value={valor}
          autoComplete={autoComplete}
          onChange={(e) => alCambiar(e.target.value)}
          className={claseInput}
        />
      )}

      {sugerencia && !error && (
        <div className="form-text">{sugerencia}</div>
      )}

      {error && (
        <div className="invalid-feedback d-block">{error}</div>
      )}
    </div>
  );
}

export default CampoFormulario;