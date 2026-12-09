import { useState } from 'react'
import { CABECERA_CALENDARIO, celdasDelMes, deISO, formatearFechaLarga, nombreMes } from '../../utils/fechas'

interface CalendarioProps {
  seleccionada: string
  onSeleccionar: (fecha: string) => void
  /** Devuelve false para los días que no se pueden elegir (pasados o sin atención). */
  esElegible: (fecha: string) => boolean
}

/** Calendario mensual, semana de lunes a domingo. */
export function Calendario({ seleccionada, onSeleccionar, esElegible }: CalendarioProps) {
  const inicial = deISO(seleccionada)
  const [vista, setVista] = useState({ anio: inicial.getFullYear(), mes: inicial.getMonth() })

  function mover(delta: number) {
    const f = new Date(vista.anio, vista.mes + delta, 1)
    setVista({ anio: f.getFullYear(), mes: f.getMonth() })
  }

  return (
    <div className="calendario">
      <div className="calendario__titulo">
        <button type="button" className="boton boton--pequeno" onClick={() => mover(-1)} aria-label="Mes anterior">‹</button>
        <span aria-live="polite">{nombreMes(vista.anio, vista.mes)}</span>
        <button type="button" className="boton boton--pequeno" onClick={() => mover(1)} aria-label="Mes siguiente">›</button>
      </div>
      <div className="calendario__rejilla">
        {CABECERA_CALENDARIO.map((d, i) => (
          <span key={`${d}${i}`} className="calendario__cabecera" aria-hidden="true">{d}</span>
        ))}
        {celdasDelMes(vista.anio, vista.mes).map((fecha, i) =>
          fecha === null ? (
            <span key={`h${i}`} />
          ) : (
            <button
              key={fecha}
              type="button"
              className="calendario__dia"
              aria-label={formatearFechaLarga(fecha)}
              aria-pressed={fecha === seleccionada}
              disabled={!esElegible(fecha)}
              onClick={() => onSeleccionar(fecha)}
            >
              {deISO(fecha).getDate()}
            </button>
          ),
        )}
      </div>
    </div>
  )
}
