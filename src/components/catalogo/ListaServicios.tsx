import { Link } from 'react-router-dom'
import type { Servicio } from '../../types/servicio'
import { describirDiasCorto } from '../../utils/fechas'
import { formatearPrecio } from '../../utils/formato'
import { Mensaje } from '../comunes/Mensaje'

interface ListaServiciosProps {
  proveedorId: string
  servicios: Servicio[]
}

/** Servicios publicados de un proveedor, cada uno con su botón Reservar. */
export function ListaServicios({ proveedorId, servicios }: ListaServiciosProps) {
  if (servicios.length === 0) {
    return (
      <div className="formulario" style={{ marginTop: 16 }}>
        <Mensaje tipo="aviso" titulo="Este proveedor todavía no tiene servicios">
          No es posible solicitar una reserva. Vuelve al catálogo para encontrar otro proveedor.
        </Mensaje>
        <Link to="/servicios" className="boton boton--secundario">
          Volver al catálogo
        </Link>
      </div>
    )
  }
  return (
    <ul className="servicios" aria-label="Servicios del proveedor">
      {servicios.map((s) => (
        <li key={s.id} className="servicio">
          <div className="servicio__info">
            <h3>{s.nombre}</h3>
            <p className="servicio__meta">
              {s.duracion} minutos · {describirDiasCorto(s.dias)} {s.desde}–{s.hasta}
            </p>
            <p className="texto-suave">{s.descripcion}</p>
          </div>
          <div>
            <p className="servicio__precio">{formatearPrecio(s.precio)}</p>
            <Link to={`/servicios/${proveedorId}/reservar/${s.id}`} className="boton boton--primario boton--pequeno" aria-label={`Reservar ${s.nombre}`}>
              Reservar
            </Link>
          </div>
        </li>
      ))}
    </ul>
  )
}
