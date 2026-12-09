import { ETIQUETA_ESTADO } from '../../types/reserva'
import type { EstadoReserva } from '../../types/reserva'

export function InsigniaEstado({ estado }: { estado: EstadoReserva }) {
  return <span className={`insignia insignia--${estado}`}>{ETIQUETA_ESTADO[estado]}</span>
}
