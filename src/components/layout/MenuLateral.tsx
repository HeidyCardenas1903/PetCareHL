import { Link, NavLink } from 'react-router-dom'
import type { Usuario } from '../../types/usuario'
import { ICONOS, type NombreIcono } from '../../utils/iconos'
import { iniciales } from '../../utils/navegacion'

interface Opcion {
  a: string
  texto: string
  icono: NombreIcono
  fin?: boolean
}

const PROPIETARIO: Opcion[] = [
  { a: '/servicios', texto: 'Buscar servicios', icono: 'buscar' },
  { a: '/propietario/solicitudes', texto: 'Mis solicitudes', icono: 'solicitudes' },
  { a: '/propietario/mascotas', texto: 'Mis mascotas', icono: 'mascotas' },
  { a: '/propietario/perfil', texto: 'Mi perfil', icono: 'perfil' },
  { a: '/ayuda', texto: 'Ayuda', icono: 'ayuda' },
]

const PROVEEDOR: Opcion[] = [
  { a: '/proveedor/agenda', texto: 'Mi agenda', icono: 'agenda' },
  { a: '/proveedor/catalogo', texto: 'Mi catálogo', icono: 'catalogo', fin: true },
  { a: '/proveedor/catalogo/nuevo', texto: 'Publicar servicio', icono: 'publicar' },
  { a: '/proveedor/perfil', texto: 'Mi perfil', icono: 'perfil' },
  { a: '/ayuda', texto: 'Ayuda', icono: 'ayuda' },
]

interface MenuLateralProps {
  usuario: Usuario
  onSalir: () => void
  onRestablecer: () => void
}

/** Menú de la aplicación con sesión iniciada: lateral en escritorio y barra inferior en el celular. */
export function MenuLateral({ usuario, onSalir, onRestablecer }: MenuLateralProps) {
  const esProveedor = usuario.rol === 'proveedor'
  const opciones = esProveedor ? PROVEEDOR : PROPIETARIO
  return (
    <aside className="lateral">
      <Link to="/" className="lateral__marca" aria-label="PetCare, ir a la página de inicio">
        <img src="/img/logo-icono.png" alt="" />
        <span>PetCare</span>
      </Link>
      <p className="lateral__perfil">{esProveedor ? 'Panel profesional' : 'Panel del propietario'}</p>
      <nav aria-label="Principal" className="lateral__nav">
        {opciones.map((o) => (
          <NavLink key={o.a} to={o.a} end={o.fin} className="lateral__enlace">
            {ICONOS[o.icono]}
            <span>{o.texto}</span>
          </NavLink>
        ))}
      </nav>
      <div className="lateral__sesion">
        <Link to={esProveedor ? '/proveedor/cuenta' : '/propietario/cuenta'} className="lateral__usuario" aria-label={`Mi cuenta: ${usuario.nombre}`}>
          <span className="avatar" aria-hidden="true">{iniciales(usuario.nombre)}</span>
          <span className="lateral__nombre">
            {usuario.nombre}
            <small>{esProveedor ? 'Proveedor' : 'Propietario'}</small>
          </span>
        </Link>
        <button type="button" className="lateral__salir" onClick={onSalir}>
          {ICONOS.salir}
          <span>Salir</span>
        </button>
      </div>
      <button type="button" className="boton boton--enlace lateral__restablecer" onClick={onRestablecer}>
        Restablecer datos de demostración
      </button>
    </aside>
  )
}
