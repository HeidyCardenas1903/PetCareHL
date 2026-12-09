import { Link } from 'react-router-dom'
import type { ReservaDetallada } from '../../types/reserva'
import { NOMBRE_ESPECIE } from '../../types/mascota'
import { formatearFecha, rangoHorario } from '../../utils/fechas'
import { formatearPrecio } from '../../utils/formato'
import { InsigniaEstado } from '../comunes/Insignia'

interface TarjetaAgendaProps {
  reserva: ReservaDetallada
  /** Si se omiten, la tarjeta es de solo lectura (agenda confirmada, detalle) */
  onConfirmar?: (reserva: ReservaDetallada) => void
  onRechazar?: (reserva: ReservaDetallada) => void
}

/** Solicitud recibida por el proveedor, con los botones Confirmar y Rechazar. */
export function TarjetaAgenda({ reserva, onConfirmar, onRechazar }: TarjetaAgendaProps) {
  const nombre = `${reserva.servicioNombre} de ${reserva.mascotaNombre}`
  return (
    <li className="solicitud" aria-label={nombre}>
      <div className="solicitud__fila">
        <div>
          <p className="solicitud__titulo">{reserva.servicioNombre}</p>
          <p className="solicitud__meta">
            {reserva.mascotaNombre}
            {reserva.mascotaEspecie && ` · ${NOMBRE_ESPECIE[reserva.mascotaEspecie]}`} · {reserva.propietarioNombre}
          </p>
        </div>
        <InsigniaEstado estado={reserva.estado} />
      </div>
      <p className="solicitud__meta">
        {formatearFecha(reserva.fecha)} · {rangoHorario(reserva.hora, reserva.duracion)} · {formatearPrecio(reserva.precio)}
      </p>
      {reserva.estado === 'rechazada' && reserva.motivoRechazo && (
        <div className="motivo"><strong>Motivo comunicado</strong>{reserva.motivoRechazo}</div>
      )}
      <div className="solicitud__acciones">
        {reserva.estado === 'pendiente' && onConfirmar && onRechazar && (
          <>
            <button type="button" className="boton boton--primario boton--pequeno" aria-label={`Confirmar ${nombre}`} onClick={() => onConfirmar(reserva)}>Confirmar</button>
            <button type="button" className="boton boton--peligro boton--pequeno" aria-label={`Rechazar ${nombre}`} onClick={() => onRechazar(reserva)}>Rechazar</button>
          </>
        )}
        <Link to={`/proveedor/reservas/${reserva.id}`} className="boton boton--secundario boton--pequeno" aria-label={`Ver detalle de ${nombre}`}>Ver detalle</Link>
      </div>
    </li>
  )
}
