import type { Proveedor } from '../../types/proveedor'
import { ETIQUETA_ESPECIE } from '../../types/mascota'
import { describirDias } from '../../utils/fechas'

/** Cabecera de la ficha pública: foto, descripción, especies y horario. */
export function FichaProveedor({ proveedor }: { proveedor: Proveedor }) {
  return (
    <div>
      <img className="ficha__foto" src={proveedor.foto} alt={`Fotografía ilustrativa de ${proveedor.nombreComercial}`} />
      <div className="ficha__datos">
        <p className="sobretitulo">{proveedor.tipoAtencion}</p>
        <h1>{proveedor.nombreComercial}</h1>
        <p>{proveedor.descripcion}</p>
        <p>
          {proveedor.especies.map((e) => (
            <span key={e} className="etiqueta" style={{ marginRight: 8 }}>{ETIQUETA_ESPECIE[e]}</span>
          ))}
        </p>
        <p className="texto-suave">
          {describirDias(proveedor.dias)} {proveedor.desde}–{proveedor.hasta}
        </p>
      </div>
    </div>
  )
}
