import type { ReservaDetallada } from '../../types/reserva'
import { aISO, deISO, formatearFechaLarga, rangoHorario, sumarDias } from '../../utils/fechas'

interface AgendaSemanalProps {
  reservas: ReservaDetallada[]
  /** Un día cualquiera de la semana a mostrar (se muestran lunes a domingo). */
  referencia: string
}

/** Vista semanal: cada día con sus solicitudes ordenadas por hora. */
export function AgendaSemanal({ reservas, referencia }: AgendaSemanalProps) {
  const f = deISO(referencia)
  const lunes = sumarDias(aISO(f), -((f.getDay() + 6) % 7))
  const dias = Array.from({ length: 7 }, (_, i) => sumarDias(lunes, i))
  return (
    <div className="semana">
      {dias.map((dia) => {
        const delDia = reservas.filter((r) => r.fecha === dia && r.estado !== 'rechazada').sort((a, b) => a.hora.localeCompare(b.hora))
        return (
          <section key={dia} className="semana__dia" aria-label={formatearFechaLarga(dia)}>
            <h3>{formatearFechaLarga(dia)}</h3>
            {delDia.length === 0 ? (
              <p className="texto-suave">Sin solicitudes</p>
            ) : (
              <ul>
                {delDia.map((r) => (
                  <li key={r.id}>
                    {rangoHorario(r.hora, r.duracion)} · {r.mascotaNombre} · {r.servicioNombre} · {r.estado === 'confirmada' ? 'Confirmada' : 'Pendiente'}
                  </li>
                ))}
              </ul>
            )}
          </section>
        )
      })}
    </div>
  )
}
