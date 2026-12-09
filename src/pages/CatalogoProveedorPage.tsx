import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { EstadoVacio } from '../components/comunes/EstadoVacio'
import { Mensaje } from '../components/comunes/Mensaje'
import { TarjetaServicioProveedor } from '../components/proveedor/TarjetaServicioProveedor'
import { useServiciosProveedor } from '../hooks/useServiciosProveedor'
import { useSesion } from '../hooks/useSesion'
import type { Servicio } from '../types/servicio'

export function CatalogoProveedorPage() {
  const { usuario } = useSesion()
  const proveedorId = usuario?.proveedorId ?? ''
  const { servicios, cargando, error, publicar, eliminar } = useServiciosProveedor(proveedorId)
  const [aviso, setAviso] = useState<{ tipo: 'error' | 'exito'; texto: string } | null>(null)
  const navegar = useNavigate()

  async function alPublicar(s: Servicio) {
    const r = await publicar(s.id)
    setAviso(r.ok ? { tipo: 'exito', texto: `«${s.nombre}» ya está visible en el catálogo.` } : { tipo: 'error', texto: r.error })
  }
  async function alEliminar(s: Servicio) {
    if (!window.confirm(`¿Eliminar «${s.nombre}»?`)) return
    const r = await eliminar(s.id)
    setAviso(r.ok ? { tipo: 'exito', texto: `«${s.nombre}» se eliminó.` } : { tipo: 'error', texto: r.error })
  }

  return (
    <section>
      <div className="pagina__intro">
        <h1>Mi catálogo</h1>
        <p className="texto-suave">Gestiona los servicios que se muestran a los propietarios.</p>
      </div>
      {error && <Mensaje tipo="error">{error}</Mensaje>}
      {aviso && <Mensaje tipo={aviso.tipo}>{aviso.texto}</Mensaje>}
      {cargando ? (
        <p className="texto-suave">Cargando…</p>
      ) : servicios.length === 0 ? (
        <EstadoVacio titulo="Aún no tienes servicios" texto="Publica tu primer servicio para que las familias puedan solicitarlo." />
      ) : (
        <ul className="servicios">{servicios.map((s) => <TarjetaServicioProveedor key={s.id} servicio={s} onEditar={(x) => navegar(`/proveedor/catalogo/${x.id}/editar`)} onEliminar={(x) => void alEliminar(x)} onPublicar={(x) => void alPublicar(x)} />)}</ul>
      )}
      <div className="acciones">
        <Link to="/proveedor/catalogo/nuevo" className="boton boton--primario">Publicar servicio</Link>
        <Link to={`/servicios/${proveedorId}`} className="boton boton--secundario">Ver catálogo público</Link>
        <Link to="/proveedor/agenda" className="boton boton--secundario">Mi agenda</Link>
      </div>
    </section>
  )
}
