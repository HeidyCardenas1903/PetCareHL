import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { EstadoVacio } from '../components/comunes/EstadoVacio'
import { Mensaje } from '../components/comunes/Mensaje'
import { FormularioPerfilProveedor } from '../components/proveedor/FormularioPerfilProveedor'
import { useProveedor } from '../hooks/useProveedor'
import { useSesion } from '../hooks/useSesion'
import { describirDias } from '../utils/fechas'
import type { DatosProveedor } from '../types/proveedor'

export function PerfilProveedorPage() {
  const { usuario, cerrarSesion } = useSesion()
  const { proveedor, cargando, actualizar } = useProveedor(usuario?.proveedorId ?? '')
  const [editando, setEditando] = useState(false)
  const [guardado, setGuardado] = useState(false)
  const navegar = useNavigate()

  async function guardar(datos: DatosProveedor) {
    const r = await actualizar(datos)
    if (r.ok) { setEditando(false); setGuardado(true) }
    return r
  }
  async function salir() {
    navegar('/') // primero se sale de la pantalla privada para que no redirija al login
    await cerrarSesion()
  }

  if (cargando) return <p className="texto-suave">Cargando…</p>
  if (!proveedor) return <EstadoVacio titulo="No encontramos tu perfil profesional" texto="Vuelve a iniciar sesión." />
  return (
    <section className="contenido--estrecho" style={{ margin: '0 auto' }}>
      <div className="pagina__intro">
        <h1>Perfil profesional</h1>
        <p className="texto-suave">Datos públicos de {proveedor.nombreComercial}.</p>
      </div>
      {guardado && <Mensaje tipo="exito" titulo="Perfil actualizado">Los cambios ya se ven en el catálogo.</Mensaje>}
      {editando ? (
        <FormularioPerfilProveedor proveedor={proveedor} onGuardar={guardar} onCancelar={() => setEditando(false)} />
      ) : (
        <>
          <div className="tarjeta tarjeta--lila datos">
            <p className="datos__nombre">{proveedor.nombreComercial}</p>
            <p>Responsable: {proveedor.responsable} · {proveedor.correo}</p>
          </div>
          <div className="tarjeta tarjeta--lila datos" style={{ marginTop: 16 }}>
            <h2>Atención en consultorio</h2>
            <p>{describirDias(proveedor.dias)} {proveedor.desde}–{proveedor.hasta}</p>
          </div>
          <div className="acciones">
            <button type="button" className="boton boton--primario" onClick={() => { setGuardado(false); setEditando(true) }}>Editar perfil</button>
            <Link to="/proveedor/catalogo" className="boton boton--secundario">Mi catálogo</Link>
            <Link to="/proveedor/agenda" className="boton boton--secundario">Mi agenda</Link>
            <Link to="/proveedor/cuenta" className="boton boton--secundario">Mi cuenta</Link>
            <button type="button" className="boton boton--secundario" onClick={() => void salir()}>Cerrar sesión</button>
          </div>
        </>
      )}
    </section>
  )
}
