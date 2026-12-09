interface PiePaginaProps {
  onRestablecer: () => void
}

export function PiePagina({ onRestablecer }: PiePaginaProps) {
  return (
    <footer className="pie">
      <div className="pie__interior">
        <span>PetCare · Cuidamos con amor</span>
        <span>Datos de demostración · Precios orientativos en EUR, no verificados</span>
        <button type="button" className="boton boton--enlace" onClick={onRestablecer}>
          Restablecer datos de demostración
        </button>
      </div>
    </footer>
  )
}
