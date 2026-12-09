import { Link, NavLink } from 'react-router-dom'
import type { Usuario } from '../../types/usuario'

interface Enlace {
  a: string
  texto: string
  fin?: boolean
}

const PUBLICO: Enlace[] = [
  { a: '/', texto: 'Conoce PetCare', fin: true },
  { a: '/servicios', texto: 'Servicios' },
  { a: '/como-funciona', texto: 'Cómo funciona' },
  { a: '/registro?rol=proveedor', texto: 'Para proveedores' },
  { a: '/ayuda', texto: 'Ayuda' },
]
const PROPIETARIO: Enlace[] = [
  { a: '/servicios', texto: 'Servicios' },
  { a: '/propietario/solicitudes', texto: 'Mis solicitudes' },
  { a: '/propietario/mascotas', texto: 'Mis mascotas' },
  { a: '/ayuda', texto: 'Ayuda' },
  { a: '/propietario/cuenta', texto: 'Mi cuenta' },
]
const PROVEEDOR: Enlace[] = [
  { a: '/proveedor/agenda', texto: 'Mi agenda' },
  { a: '/proveedor/catalogo', texto: 'Mi catálogo' },
  { a: '/proveedor/perfil', texto: 'Mi perfil' },
  { a: '/ayuda', texto: 'Ayuda' },
  { a: '/servicios', texto: 'Vista propietario' },
]

interface BarraNavegacionProps {
  usuario: Usuario | null
}

/** Menú principal: cambia según el rol de la sesión. */
export function BarraNavegacion({ usuario }: BarraNavegacionProps) {
  const enlaces = usuario === null ? PUBLICO : usuario.rol === 'propietario' ? PROPIETARIO : PROVEEDOR
  return (
    <header className="barra">
      <div className="barra__interior">
        <Link to="/" className="barra__logo" aria-label="PetCare, ir al inicio">
          <img src="/img/logo-icono.png" alt="" />
          PetCare
        </Link>
        <nav aria-label="Principal">
          <ul className="barra__menu">
            {enlaces.map((e) => (
              <li key={e.a}>
                <NavLink to={e.a} end={e.fin} className="barra__enlace">
                  {e.texto}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="barra__acciones">
          {usuario === null && (
            <Link to="/login" className="boton boton--primario">
              Iniciar sesión
            </Link>
          )}
          {usuario?.rol === 'propietario' && <span className="barra__usuario">{usuario.nombre}</span>}
          {usuario?.rol === 'proveedor' && (
            <Link to="/proveedor/catalogo/nuevo" className="boton boton--primario">
              Publicar servicio
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
