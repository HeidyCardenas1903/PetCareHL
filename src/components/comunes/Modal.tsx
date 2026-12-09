import type { ReactNode } from 'react'

interface ModalProps {
  titulo: string
  children: ReactNode
}

/** Ventana de diálogo accesible: bloquea el resto de la pantalla hasta cerrarla. */
export function Modal({ titulo, children }: ModalProps) {
  return (
    <div className="modal-fondo">
      <div className="modal" role="dialog" aria-modal="true" aria-label={titulo}>
        <h2>{titulo}</h2>
        {children}
      </div>
    </div>
  )
}
