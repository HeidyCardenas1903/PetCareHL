import type { ReactNode } from 'react'

interface EstadoVacioProps {
  titulo: string
  texto: string
  children?: ReactNode
}

/** Pantalla de "sin resultados" con una acción opcional. */
export function EstadoVacio({ titulo, texto, children }: EstadoVacioProps) {
  return (
    <div className="vacio">
      <h2>{titulo}</h2>
      <p>{texto}</p>
      {children}
    </div>
  )
}
