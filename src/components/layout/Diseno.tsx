import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useSesion } from '../../hooks/useSesion'
import { BarraNavegacion } from './BarraNavegacion'
import { MenuLateral } from './MenuLateral'
import { PiePagina } from './PiePagina'

/**
 * Marco de todas las pantallas.
 * - Sin sesión (y siempre en la landing): barra pública con las secciones de promoción.
 * - Con sesión: menú lateral propio de cada perfil, como una aplicación.
 */
export function Diseno() {
  const { usuario, cerrarSesion, restablecerDemostracion } = useSesion()
  const navegar = useNavigate()
  const { pathname } = useLocation()

  async function restablecer() {
    if (!window.confirm('¿Borrar tus cambios y volver a los datos de demostración?')) return
    navegar('/') // primero se sale de la pantalla privada para que no redirija al login
    await restablecerDemostracion()
  }

  async function salir() {
    navegar('/')
    await cerrarSesion()
  }

  if (usuario !== null && pathname !== '/') {
    return (
      <div className="app-privada">
        <MenuLateral usuario={usuario} onSalir={() => void salir()} onRestablecer={() => void restablecer()} />
        <main className="contenido app-privada__contenido">
          <Outlet />
        </main>
      </div>
    )
  }

  return (
    <div className="aplicacion">
      <BarraNavegacion usuario={usuario} />
      <main className={pathname === '/' ? 'contenido contenido--landing' : 'contenido'}>
        <Outlet />
      </main>
      <PiePagina onRestablecer={() => void restablecer()} />
    </div>
  )
}
