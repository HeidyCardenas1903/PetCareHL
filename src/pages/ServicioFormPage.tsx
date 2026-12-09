import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { EstadoVacio } from '../components/comunes/EstadoVacio'
import { Mensaje } from '../components/comunes/Mensaje'
import { FormularioServicio } from '../components/proveedor/FormularioServicio'
import { useProveedor } from '../hooks/useProveedor'
import { useServiciosProveedor } from '../hooks/useServiciosProveedor'
import { useSesion } from '../hooks/useSesion'
import type { DatosServicio, EstadoServicio, Servicio } from '../types/servicio'
import { describirDias } from '../utils/fechas'
import { formatearPrecio } from '../utils/formato'

/** Sirve para crear (/nuevo) y para editar (/:servicioId/editar). */
export function ServicioFormPage() {
  const { servicioId } = useParams()
  const { usuario } = useSesion()
  const proveedorId = usuario?.proveedorId ?? ''
  const { servicios, cargando, crear, actualizar } = useServiciosProveedor(proveedorId)
  const { proveedor } = useProveedor(proveedorId)
  const [guardado, setGuardado] = useState<Servicio | null>(null) // pantalla de confirmación
  const [enEdicion, setEnEdicion] = useState<Servicio | null>(null) // servicio recién guardado que se sigue editando
  const [claveFormulario, setClaveFormulario] = useState(0)
  const navegar = useNavigate()

  const existente = servicioId ? servicios.find((s) => s.id === servicioId) : undefined
  const edicionActiva = existente ?? enEdicion ?? undefined

  async function guardar(datos: DatosServicio, estado: EstadoServicio) {
    const r = edicionActiva ? await actualizar(edicionActiva.id, datos, estado) : await crear(datos, estado)
    if (r.ok) {
      setGuardado(r.valor)
      setEnEdicion(r.valor)
    }
    return r
  }

  if (cargando || !proveedor) return <p className="texto-suave">Cargando…</p>
  if (servicioId && !existente && !guardado) {
    return <EstadoVacio titulo="No encontramos ese servicio" texto="Puede que se haya eliminado."><Link to="/proveedor/catalogo" className="boton boton--primario">Mi catálogo</Link></EstadoVacio>
  }

  if (guardado) {
    const publicado = guardado.estado === 'publicado'
    return (
      <section className="contenido--estrecho" style={{ margin: '0 auto' }}>
        <div className="tarjeta formulario">
          <Mensaje tipo="exito" titulo={publicado ? 'Servicio publicado' : 'Borrador guardado'}>
            {publicado ? 'Tu servicio ya está visible en el catálogo.' : 'Puedes continuar la edición antes de publicar.'}
          </Mensaje>
          <h2>{guardado.nombre}</h2>
          <p>{formatearPrecio(guardado.precio)} · {describirDias(guardado.dias)}</p>
          <div className="acciones">
            {publicado ? (
              <Link to={`/servicios/${proveedorId}`} className="boton boton--primario">Ver ficha pública</Link>
            ) : (
              <button type="button" className="boton boton--primario" onClick={() => { setClaveFormulario((k) => k + 1); setGuardado(null) }}>Continuar edición</button>
            )}
            <Link to="/proveedor/catalogo" className="boton boton--secundario">Mi catálogo</Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section>
      <div className="pagina__intro">
        <p className="sobretitulo">Mi catálogo / {edicionActiva ? 'Editar servicio' : 'Nuevo servicio'}</p>
        <h1>{edicionActiva ? 'Edita tu servicio' : 'Publica un servicio'}</h1>
        <p className="texto-suave">Define los cuidados que ofreces y cuándo pueden solicitar una reserva.</p>
      </div>
      <FormularioServicio key={`${edicionActiva?.id ?? 'nuevo'}-${claveFormulario}`} inicial={edicionActiva} porDefecto={{ dias: proveedor.dias, desde: proveedor.desde, hasta: proveedor.hasta, especies: proveedor.especies }} onGuardar={guardar} onCancelar={() => navegar('/proveedor/catalogo')} />
    </section>
  )
}
