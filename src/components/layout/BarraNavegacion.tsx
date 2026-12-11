import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import type { Usuario } from '../../types/usuario'
import { SECCIONES_LANDING } from '../../utils/navegacion'
import { rutaInicio } from '../../utils/rutas'

interface BarraNavegacionProps {
  usuario: Usuario | null
}

/** Barra pública: solo aparece en la landing y en las pantallas sin sesión. */
export function BarraNavegacion({ usuario }: BarraNavegacionProps) {
  const { pathname, hash } = useLocation()
  const [abierto, setAbierto] = useState(false)
  const activa = pathname === '/' ? hash.slice(1) || 'conoce' : null

  return (
    <header className="barra">
      <div className="barra__interior">
        <Link to="/" className="barra__logo" aria-label="PetCare, ir al inicio">
          <img src="/img/logo-icono.png" alt="" />
          PetCare
        </Link>
        <button
          type="button"
          className="barra__alternar"
          aria-expanded={abierto}
          aria-controls="menu-publico"
          onClick={() => setAbierto(!abierto)}
        >
          {abierto ? 'Cerrar menú' : 'Menú'}
        </button>
        <nav id="menu-publico" aria-label="Principal" className={abierto ? 'barra__nav barra__nav--abierta' : 'barra__nav'}>
          <ul className="barra__menu">
            {SECCIONES_LANDING.map((s) => (
              <li key={s.id}>
                <Link
                  to={{ pathname: '/', hash: `#${s.id}` }}
                  className="barra__enlace"
                  aria-current={activa === s.id ? 'location' : undefined}
                  onClick={() => setAbierto(false)}
                >
                  {s.texto}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="barra__acciones">
          {usuario === null ? (
            <Link to="/login" className="boton boton--primario">
              Iniciar sesión
            </Link>
          ) : (
            <Link to={rutaInicio(usuario)} className="boton boton--primario">
              Ir a mi panel
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
