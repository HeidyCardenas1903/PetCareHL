import { Outlet, useNavigate } from 'react-router-dom'
import { useSesion } from '../../hooks/useSesion'
import { BarraNavegacion } from './BarraNavegacion'
import { PiePagina } from './PiePagina'

/** Marco común de todas las pantallas: barra, contenido y pie. */
export function Diseno() {
  const { usuario, restablecerDemostracion } = useSesion()
  const navegar = useNavigate()

  async function restablecer() {
    if (!window.confirm('¿Borrar tus cambios y volver a los datos de demostración?')) return
    navegar('/') // primero se sale de la pantalla privada para que no redirija al login
    await restablecerDemostracion()
  }

  return (
    <div className="aplicacion">
      <BarraNavegacion usuario={usuario} />
      <main className="contenido">
        <Outlet />
      </main>
      <PiePagina onRestablecer={restablecer} />
    </div>
  )
}
