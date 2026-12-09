import type { ReactNode } from 'react'

interface MensajeProps {
  tipo: 'error' | 'exito' | 'info' | 'aviso'
  titulo?: string
  children?: ReactNode
}

/** Aviso destacado: los errores usan role="alert" para que se anuncien al aparecer. */
export function Mensaje({ tipo, titulo, children }: MensajeProps) {
  return (
    <div className={`mensaje mensaje--${tipo}`} role={tipo === 'error' ? 'alert' : 'status'}>
      {titulo && <p className="mensaje__titulo">{titulo}</p>}
      {children && <div>{children}</div>}
    </div>
  )
}
