import { Link } from 'react-router-dom'
import type { ItemCatalogo } from '../../services/catalogoService'
import { ETIQUETA_ESPECIE } from '../../types/mascota'
import { describirDiasCorto } from '../../utils/fechas'
import { formatearPrecio, iniciales } from '../../utils/formato'

/** Tarjeta del catálogo: foto, horario, precios orientativos y especies atendidas. */
export function TarjetaProveedor({ proveedor, servicios }: ItemCatalogo) {
  const precios = servicios.map((s) => s.precio).filter((p): p is number => p !== null)
  const unicos = [...new Set(precios)].sort((a, b) => a - b)
  return (
    <article className="proveedor" aria-label={proveedor.nombreComercial}>
      <img className="proveedor__foto" src={proveedor.foto} alt={`Fotografía ilustrativa de ${proveedor.nombreComercial}`} loading="lazy" />
      <div className="proveedor__cuerpo">
        <div className="proveedor__cabecera">
          <span className="avatar" aria-hidden="true">{iniciales(proveedor.nombreComercial)}</span>
          <span>
            Servicios para tu mascota
            <br />
            {describirDiasCorto(proveedor.dias)} {proveedor.desde}–{proveedor.hasta}
          </span>
        </div>
        <h3>{proveedor.nombreComercial}</h3>
        <p className="texto-suave">{proveedor.resumen}</p>
        {unicos.length > 0 ? (
          <p className="proveedor__precios">{unicos.map(formatearPrecio).join(' · ')}</p>
        ) : (
          <p className="texto-suave">Sin servicios publicados</p>
        )}
        <div className="proveedor__pie">
          <span className="etiqueta">{proveedor.especies.map((e) => ETIQUETA_ESPECIE[e]).join(' y ')}</span>
          <Link to={`/servicios/${proveedor.id}`} className="boton boton--secundario boton--pequeno" aria-label={`Ver más de ${proveedor.nombreComercial}`}>
            Ver más
          </Link>
        </div>
      </div>
    </article>
  )
}
