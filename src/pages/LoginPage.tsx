import { useState } from 'react'
import { Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { FormularioLogin } from '../components/auth/FormularioLogin'
import { PanelAuth } from '../components/auth/PanelAuth'
import { Mensaje } from '../components/comunes/Mensaje'
import { useSesion } from '../hooks/useSesion'
import type { Rol } from '../types/usuario'
import { rutaInicio } from '../utils/rutas'

export function LoginPage() {
  const { usuario, iniciarSesion, iniciarDemostracion } = useSesion()
  const [errorDemo, setErrorDemo] = useState<string | null>(null)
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

  async function entrarDemostracion(rolDemo: Rol) {
    const resultado = await iniciarDemostracion(rolDemo)
    if (resultado.ok) navegar(rutaInicio(resultado.valor), { replace: true })
    else setErrorDemo(resultado.error)
  }

  return (
    <div className="auth">
      <div className="auth__formulario">
        <div className="pagina__intro">
          <p className="sobretitulo">Tu cuenta PetCare</p>
          <h1>Qué bueno verte de nuevo</h1>
          <p className="texto-suave">Accede a tus mascotas, servicios y próximas reservas, o a tu catálogo profesional.</p>
        </div>
        <section className="tarjeta demostracion" aria-labelledby="titulo-demostracion">
          <h2 id="titulo-demostracion">Acceso de demostración</h2>
          <p className="texto-suave">Explora PetCare con datos de ejemplo, sin escribir ninguna contraseña.</p>
          {errorDemo && <Mensaje tipo="error">{errorDemo}</Mensaje>}
          <div className="enlaces-formulario">
            <button type="button" className="boton boton--secundario boton--pequeno" onClick={() => void entrarDemostracion('propietario')}>
              Probar como propietaria
            </button>
            <button type="button" className="boton boton--secundario boton--pequeno" onClick={() => void entrarDemostracion('proveedor')}>
              Probar como proveedor
            </button>
          </div>
        </section>
        <FormularioLogin key={rol} rolInicial={rol} onIniciar={enviar} />
      </div>
      <PanelAuth titulo="Más tiempo juntos. Menos preocupaciones." texto="Organiza los cuidados de tu mascota, revisa tus solicitudes y encuentra su próxima visita." textoBoton="Conocer servicios" a="/servicios" />
    </div>
  )
}
