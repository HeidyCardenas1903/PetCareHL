interface CampoSelectProps {
  id: string
  etiqueta: string
  valor: string
  onCambiar: (valor: string) => void
  opciones: { valor: string; texto: string }[]
  placeholder?: string
  error?: string
  ayuda?: string
}

export function CampoSelect({ id, etiqueta, valor, onCambiar, opciones, placeholder, error, ayuda }: CampoSelectProps) {
  return (
    <div className="formulario__grupo">
      <label htmlFor={id} className="formulario__etiqueta">
        {etiqueta}
      </label>
      <select
        id={id}
        className="campo"
        value={valor}
        onChange={(e) => onCambiar(e.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
      >
        {placeholder !== undefined && <option value="">{placeholder}</option>}
        {opciones.map((o) => (
          <option key={o.valor} value={o.valor}>
            {o.texto}
          </option>
        ))}
      </select>
      {error ? (
        <p id={`${id}-error`} className="formulario__error">
          {error}
        </p>
      ) : (
        ayuda && <p className="formulario__ayuda">{ayuda}</p>
      )}
    </div>
  )
}
