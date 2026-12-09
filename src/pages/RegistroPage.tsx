import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { FormularioRegistro } from '../components/auth/FormularioRegistro'
import { PanelAuth } from '../components/auth/PanelAuth'
import { useSesion } from '../hooks/useSesion'
import type { DatosRegistro } from '../types/usuario'
import { rutaInicio } from '../utils/rutas'

export function RegistroPage() {
  const { usuario, registrar } = useSesion()
  const navegar = useNavigate()
  const [params] = useSearchParams()
  if (usuario) return <Navigate to={rutaInicio(usuario)} replace />

  const rol = params.get('rol') === 'proveedor' ? 'proveedor' : 'propietario'

  async function enviar(datos: DatosRegistro) {
    const resultado = await registrar(datos)
    if (resultado.ok) navegar(rutaInicio(resultado.valor), { replace: true })
    return resultado
  }

  return (
    <div className="auth">
      <div className="auth__formulario">
        <div className="pagina__intro">
          <p className="sobretitulo">Tu cuenta PetCare</p>
          <h1>{rol === 'proveedor' ? 'Registra tu centro de atención' : 'Empieza a cuidar mejor'}</h1>
          <p className="texto-suave">
            {rol === 'proveedor'
              ? 'Crea la cuenta profesional con la que publicarás servicios y gestionarás solicitudes.'
              : 'Crea tu cuenta para encontrar cuidados o publicar tus servicios.'}
          </p>
        </div>
        <FormularioRegistro key={rol} rolInicial={rol} onRegistrar={enviar} />
        <p className="texto-suave">¿Ofreces cuidados? Selecciona «Soy Proveedor» para publicar tu catálogo y gestionar tus solicitudes.</p>
      </div>
      <PanelAuth titulo="Su bienestar empieza contigo." texto="Consulta veterinaria, peluquería y guardería. Encuentra el cuidado que necesita tu mascota en un mismo lugar." textoBoton="Explorar servicios" a="/servicios" />
    </div>
  )
}
