import { Link, useParams } from 'react-router-dom'
import { FichaProveedor } from '../components/catalogo/FichaProveedor'
import { ListaServicios } from '../components/catalogo/ListaServicios'
import { PanelSolicitud } from '../components/catalogo/PanelSolicitud'
import { EstadoVacio } from '../components/comunes/EstadoVacio'
import { useFichaProveedor } from '../hooks/useFichaProveedor'

export function FichaProveedorPage() {
  const { proveedorId = '' } = useParams()
  const { proveedor, servicios, cargando, error } = useFichaProveedor(proveedorId)

  if (cargando) return <p className="texto-suave">Cargando…</p>
  if (error || !proveedor) {
    return (
      <EstadoVacio titulo="No encontramos a este proveedor" texto={error ?? 'Puede que ya no esté disponible.'}>
        <Link to="/servicios" className="boton boton--primario">Volver al catálogo</Link>
      </EstadoVacio>
    )
  }
  return (
    <section>
      <nav className="miga" aria-label="Migas de pan">
        <Link to="/servicios">Inicio</Link> / <Link to="/servicios">Servicios</Link> / <span>{proveedor.nombreComercial}</span>
      </nav>
      <div className="ficha">
        <div>
          <FichaProveedor proveedor={proveedor} />
          <h2 style={{ marginTop: 32 }}>{servicios.length > 0 ? 'Elige el servicio que necesita' : 'Servicios del proveedor'}</h2>
          <ListaServicios proveedorId={proveedor.id} servicios={servicios} />
        </div>
        <PanelSolicitud />
      </div>
    </section>
  )
}
