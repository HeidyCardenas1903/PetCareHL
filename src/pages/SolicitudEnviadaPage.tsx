import { Link, useParams } from 'react-router-dom'
import { EstadoVacio } from '../components/comunes/EstadoVacio'
import { InsigniaEstado } from '../components/comunes/Insignia'
import { Mensaje } from '../components/comunes/Mensaje'
import { useReserva } from '../hooks/useReserva'
import { NOMBRE_ESPECIE } from '../types/mascota'
import { formatearFecha, rangoHorario } from '../utils/fechas'

export function SolicitudEnviadaPage() {
  const { id = '' } = useParams()
  const { reserva, cargando } = useReserva(id)
  if (cargando) return <p className="texto-suave">Cargando…</p>
  if (!reserva) return <EstadoVacio titulo="No encontramos esa solicitud" texto="Revisa tus solicitudes."><Link to="/propietario/solicitudes" className="boton boton--primario">Mis solicitudes</Link></EstadoVacio>
  return (
    <section className="contenido--estrecho" style={{ margin: '0 auto' }}>
      <div className="tarjeta formulario">
        <Mensaje tipo="exito" titulo="Solicitud enviada">El proveedor recibió la solicitud y debe confirmar el horario.</Mensaje>
        <InsigniaEstado estado={reserva.estado} />
        <h2>{reserva.servicioNombre}</h2>
        <p>{reserva.proveedorNombre}</p>
        <p className="texto-suave">
          {reserva.mascotaNombre}{reserva.mascotaEspecie && ` · ${NOMBRE_ESPECIE[reserva.mascotaEspecie]}`} · {formatearFecha(reserva.fecha)} · {rangoHorario(reserva.hora, reserva.duracion)}
        </p>
        <div className="acciones">
          <Link to="/propietario/solicitudes" className="boton boton--primario">Mis solicitudes</Link>
          <Link to="/servicios" className="boton boton--secundario">Volver al catálogo</Link>
        </div>
      </div>
    </section>
  )
}
