interface GrupoOpcionesProps<T extends string | number> {
  leyenda: string
  opciones: { valor: T; texto: string }[]
  seleccionadas: T[]
  onCambiar: (valores: T[]) => void
  error?: string
}

/** Grupo de casillas con aspecto de píldoras (especies, días de atención…). */
export function GrupoOpciones<T extends string | number>({ leyenda, opciones, seleccionadas, onCambiar, error }: GrupoOpcionesProps<T>) {
  function alternar(valor: T) {
    onCambiar(seleccionadas.includes(valor) ? seleccionadas.filter((v) => v !== valor) : [...seleccionadas, valor])
  }
  return (
    <div className="formulario__grupo">
      <fieldset className="opciones">
        <legend>{leyenda}</legend>
        {opciones.map((o) => (
          <label key={o.valor} className="opcion">
            <input type="checkbox" checked={seleccionadas.includes(o.valor)} onChange={() => alternar(o.valor)} />
            {o.texto}
          </label>
        ))}
      </fieldset>
      {error && <p className="formulario__error">{error}</p>}
    </div>
  )
}
