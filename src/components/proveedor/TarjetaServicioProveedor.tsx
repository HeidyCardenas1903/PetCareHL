import type { Servicio } from '../../types/servicio'
import { ETIQUETA_ESPECIE } from '../../types/mascota'
import { describirDias } from '../../utils/fechas'
import { formatearPrecio } from '../../utils/formato'

interface TarjetaServicioProveedorProps {
  servicio: Servicio
  onEditar: (servicio: Servicio) => void
  onEliminar: (servicio: Servicio) => void
  onPublicar: (servicio: Servicio) => void
}

/** Un servicio del catálogo del proveedor con sus acciones. */
export function TarjetaServicioProveedor({ servicio, onEditar, onEliminar, onPublicar }: TarjetaServicioProveedorProps) {
  return (
    <li className="servicio">
      <div className="servicio__info">
        <h3>
          {servicio.nombre} <span className={`insignia insignia--${servicio.estado}`}>{servicio.estado === 'publicado' ? 'Publicado' : 'Borrador'}</span>
        </h3>
        <p className="servicio__meta">
          {formatearPrecio(servicio.precio)} · {servicio.duracion} min · {servicio.especies.map((e) => ETIQUETA_ESPECIE[e]).join(' y ') || 'Sin especies'} · {describirDias(servicio.dias)}
        </p>
      </div>
      <div className="solicitud__acciones">
        {servicio.estado === 'borrador' && (
          <button type="button" className="boton boton--primario boton--pequeno" aria-label={`Publicar ${servicio.nombre}`} onClick={() => onPublicar(servicio)}>Publicar</button>
        )}
        <button type="button" className="boton boton--secundario boton--pequeno" aria-label={`Editar ${servicio.nombre}`} onClick={() => onEditar(servicio)}>Editar</button>
        <button type="button" className="boton boton--peligro boton--pequeno" aria-label={`Eliminar ${servicio.nombre}`} onClick={() => onEliminar(servicio)}>Eliminar</button>
      </div>
    </li>
  )
}
