import type { ItemCatalogo } from '../../services/catalogoService'
import { ETIQUETA_ESPECIE } from '../../types/mascota'
import type { FiltroEspecie } from '../../types/mascota'
import { EstadoVacio } from '../comunes/EstadoVacio'
import { TarjetaProveedor } from './TarjetaProveedor'

interface ListaCatalogoProps {
  items: ItemCatalogo[]
  filtro: FiltroEspecie
  onVerTodas: () => void
}

/** Rejilla de proveedores, o un mensaje si el filtro no tiene resultados. */
export function ListaCatalogo({ items, filtro, onVerTodas }: ListaCatalogoProps) {
  if (items.length === 0) {
    const especie = filtro === 'todas' ? 'esta búsqueda' : ETIQUETA_ESPECIE[filtro].toLowerCase()
    return (
      <EstadoVacio titulo={`Sin resultados para ${especie}`} texto="No hay proveedores disponibles para esta especie. Prueba con otra especie o consulta todos los servicios.">
        <button type="button" className="boton boton--primario" onClick={onVerTodas}>
          Ver todas las especies
        </button>
      </EstadoVacio>
    )
  }
  return (
    <div className="rejilla" aria-label="Proveedores disponibles">
      {items.map((i) => (
        <TarjetaProveedor key={i.proveedor.id} {...i} />
      ))}
    </div>
  )
}
