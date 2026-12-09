import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useSesion } from '../../hooks/useSesion'
import type { Rol } from '../../types/usuario'
import { rutaInicio } from '../../utils/rutas'

/**
 * Acceso diferenciado por rol: sin sesión lleva al login (recordando a dónde iba);
 * con el rol equivocado lleva a la pantalla de inicio de su propio perfil.
 */
export function RutaProtegida({ rol }: { rol: Rol }) {
  const { usuario } = useSesion()
  const ubicacion = useLocation()
  if (usuario === null) {
    return <Navigate to={`/login${rol === 'proveedor' ? '?rol=proveedor' : ''}`} replace state={{ desde: ubicacion.pathname }} />
  }
  if (usuario.rol !== rol) return <Navigate to={rutaInicio(usuario)} replace />
  return <Outlet />
}
