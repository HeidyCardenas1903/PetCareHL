import type { Franja } from '../../types/reserva'
import { formatearFechaLarga } from '../../utils/fechas'

interface SelectorHorarioProps {
  fecha: string
  duracion: number
  franjas: Franja[]
  cargando: boolean
  seleccionada: string
  onSeleccionar: (hora: string) => void
}

/** "Horarios disponibles": las franjas ocupadas aparecen desactivadas. */
export function SelectorHorario({ fecha, duracion, franjas, cargando, seleccionada, onSeleccionar }: SelectorHorarioProps) {
  const hayLibres = franjas.some((f) => f.disponible)
  return (
    <div className="formulario__grupo">
      <h3>Horarios disponibles</h3>
      <p className="texto-suave">
        {formatearFechaLarga(fecha)} · Duración: {duracion} minutos
      </p>
      {cargando ? (
        <p className="texto-suave">Cargando horarios…</p>
      ) : franjas.length === 0 || !hayLibres ? (
        <p className="texto-suave">No hay horarios disponibles este día. Elige otra fecha.</p>
      ) : null}
      <div className="franjas" role="group" aria-label="Horarios disponibles">
        {franjas.map((f) => (
          <button
            key={f.hora}
            type="button"
            className="franja"
            aria-pressed={f.hora === seleccionada}
            disabled={!f.disponible}
            title={f.disponible ? undefined : 'Horario no disponible'}
            onClick={() => onSeleccionar(f.hora)}
          >
            {f.hora}
          </button>
        ))}
      </div>
    </div>
  )
}
