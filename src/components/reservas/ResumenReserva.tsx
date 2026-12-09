import { formatearFecha, rangoHorario } from '../../utils/fechas'
import { formatearPrecio } from '../../utils/formato'

interface ResumenReservaProps {
  proveedorNombre: string
  servicioNombre: string
  fecha: string
  hora: string
  duracion: number
  mascota: string
  precio: number | null
}

/** Columna "Tu solicitud": resume la elección antes de enviarla. */
export function ResumenReserva({ proveedorNombre, servicioNombre, fecha, hora, duracion, mascota, precio }: ResumenReservaProps) {
  return (
    <aside className="tarjeta tarjeta--lila resumen" aria-label="Tu solicitud">
      <h2>Tu solicitud</h2>
      <dl className="resumen__lista">
        <div><dt>Proveedor</dt><dd>{proveedorNombre}</dd></div>
        <div><dt>Servicio</dt><dd>{servicioNombre}</dd></div>
        <div><dt>Fecha</dt><dd>{formatearFecha(fecha)}</dd></div>
        <div><dt>Hora</dt><dd>{hora ? rangoHorario(hora, duracion) : 'Sin elegir'}</dd></div>
        <div><dt>Mascota</dt><dd>{mascota || 'Sin elegir'}</dd></div>
      </dl>
      <p className="resumen__precio">{formatearPrecio(precio)}</p>
      <p className="texto-suave">Precio orientativo por consulta. No se realiza ningún cobro en este formulario.</p>
      <p className="insignia insignia--pendiente" style={{ justifySelf: 'start' }}>Pendiente de confirmación</p>
      <p className="texto-suave">Podrás consultar la respuesta del proveedor en Mis solicitudes.</p>
    </aside>
  )
}
