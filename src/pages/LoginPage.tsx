import { Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { FormularioLogin } from '../components/auth/FormularioLogin'
import { PanelAuth } from '../components/auth/PanelAuth'
import { useSesion } from '../hooks/useSesion'
import type { Rol } from '../types/usuario'
import { rutaInicio } from '../utils/rutas'

export function LoginPage() {
  const { usuario, iniciarSesion } = useSesion()
  const navegar = useNavigate()
  const ubicacion = useLocation()
  const [params] = useSearchParams()
  if (usuario) return <Navigate to={rutaInicio(usuario)} replace />

  const rol: Rol = params.get('rol') === 'proveedor' ? 'proveedor' : 'propietario'
  const desde = (ubicacion.state as { desde?: string } | null)?.desde

  async function enviar(correo: string, contrasena: string, rolElegido: Rol) {
    const resultado = await iniciarSesion(correo, contrasena, rolElegido)
    if (resultado.ok) {
      // Se vuelve a donde iba, salvo que esa pantalla sea de otro rol
      const destino = desde && (rolElegido === 'proveedor') === desde.startsWith('/proveedor') ? desde : rutaInicio(resultado.valor)
      navegar(destino, { replace: true })
    }
    return resultado
  }

  return (
    <div className="auth">
      <div className="auth__formulario">
        <div className="pagina__intro">
          <p className="sobretitulo">Tu cuenta PetCare</p>
          <h1>Qué bueno verte de nuevo</h1>
          <p className="texto-suave">Accede a tus mascotas, servicios y próximas reservas, o a tu catálogo profesional.</p>
        </div>
        <FormularioLogin key={rol} rolInicial={rol} onIniciar={enviar} />
        <p className="texto-suave">Cuentas de demostración: ana.garcia@correo.es (propietaria) y agenda@olmo.es (proveedor). Contraseña: petcare12345.</p>
      </div>
      <PanelAuth titulo="Más tiempo juntos. Menos preocupaciones." texto="Organiza los cuidados de tu mascota, revisa tus solicitudes y encuentra su próxima visita." textoBoton="Conocer servicios" a="/servicios" />
    </div>
  )
}
