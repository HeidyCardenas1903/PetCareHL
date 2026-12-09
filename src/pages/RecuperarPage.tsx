import { FormularioRecuperar } from '../components/auth/FormularioRecuperar'
import { useSesion } from '../hooks/useSesion'

export function RecuperarPage() {
  const { recuperarContrasena } = useSesion()
  return (
    <div className="contenido--estrecho" style={{ margin: '0 auto' }}>
      <FormularioRecuperar onRecuperar={recuperarContrasena} />
    </div>
  )
}
