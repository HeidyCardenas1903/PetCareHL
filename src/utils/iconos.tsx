import type { ReactNode } from 'react'

/** Dibuja un icono de trazo de 24×24 que hereda el color del texto. */
function icono(trazos: ReactNode) {
  return (
    <svg className="icono" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {trazos}
    </svg>
  )
}

const CALENDARIO = (
  <>
    <rect x="3" y="4.5" width="18" height="16" rx="3" />
    <path d="M8 2.5v4M16 2.5v4M3 10h18" />
  </>
)

/** Iconos del menú lateral (con sesión iniciada). */
export const ICONOS = {
  buscar: icono(
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>,
  ),
  solicitudes: icono(
    <>
      {CALENDARIO}
      <path d="M8 15h3" />
    </>,
  ),
  mascotas: icono(
    <>
      <circle cx="5.5" cy="10" r="2" />
      <circle cx="9.5" cy="5.5" r="2" />
      <circle cx="14.5" cy="5.5" r="2" />
      <circle cx="18.5" cy="10" r="2" />
      <path d="M8 17.5c0-2.5 1.8-5 4-5s4 2.5 4 5c0 1.7-1.5 2.5-4 2.5s-4-.8-4-2.5z" />
    </>,
  ),
  perfil: icono(
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" />
    </>,
  ),
  ayuda: icono(
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.7M12 17h.01" />
    </>,
  ),
  agenda: icono(CALENDARIO),
  catalogo: icono(<path d="M4 6h16M4 12h16M4 18h10" />),
  publicar: icono(
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v8M8 12h8" />
    </>,
  ),
  salir: icono(<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l-5-5 5-5M5 12h11" />),
}

export type NombreIcono = keyof typeof ICONOS
