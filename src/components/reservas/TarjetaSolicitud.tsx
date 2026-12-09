import { Link } from 'react-router-dom'
import type { ReservaDetallada } from '../../types/reserva'
import { NOMBRE_ESPECIE } from '../../types/mascota'
import { formatearFecha, rangoHorario } from '../../utils/fechas'
import { formatearPrecio } from '../../utils/formato'
import { InsigniaEstado } from '../comunes/Insignia'

/** Solicitud vista por el propietario: estado, motivo si fue rechazada y acciones. */
export function TarjetaSolicitud({ reserva }: { reserva: ReservaDetallada }) {
  return (
    <li className="solicitud" aria-label={`${reserva.servicioNombre} de ${reserva.mascotaNombre}`}>
      <div className="solicitud__fila">
        <div>
          <p className="solicitud__titulo">{reserva.servicioNombre}</p>
          <p className="solicitud__meta">{reserva.proveedorNombre}</p>
        </div>
        <InsigniaEstado estado={reserva.estado} />
      </div>
      <p className="solicitud__meta">
        {reserva.mascotaNombre}
        {reserva.mascotaEspecie && ` · ${NOMBRE_ESPECIE[reserva.mascotaEspecie]}`} · {formatearFecha(reserva.fecha)} · {rangoHorario(reserva.hora, reserva.duracion)} · {formatearPrecio(reserva.precio)}
      </p>
      {reserva.estado === 'rechazada' && reserva.motivoRechazo && (
        <div className="motivo">
          <strong>Motivo del rechazo</strong>
          {reserva.motivoRechazo}
        </div>
      )}
      <div className="solicitud__acciones">
        <Link to={`/propietario/solicitudes/${reserva.id}`} className="boton boton--secundario boton--pequeno" aria-label={`Ver detalle de ${reserva.servicioNombre} de ${reserva.mascotaNombre}`}>
          Ver detalle
        </Link>
        {reserva.estado === 'rechazada' && (
          <Link to={`/servicios/${reserva.proveedorId}/reservar/${reserva.servicioId}`} className="boton boton--primario boton--pequeno">
            Elegir otro horario
          </Link>
        )}
      </div>
    </li>
  )
}
