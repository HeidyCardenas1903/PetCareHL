import type { ChangeEvent, Ref } from 'react'

interface CampoProps {
  id: string
  etiqueta: string
  valor: string
  onCambiar: (valor: string) => void
  tipo?: 'text' | 'email' | 'password' | 'number' | 'time'
  error?: string
  ayuda?: string
  placeholder?: string
  autoComplete?: string
  multilinea?: boolean
  desactivado?: boolean
  referencia?: Ref<HTMLInputElement>
}

/** Etiqueta + campo + mensaje de ayuda o error, conectados para lectores de pantalla. */
export function Campo({ id, etiqueta, valor, onCambiar, tipo = 'text', error, ayuda, placeholder, autoComplete, multilinea, desactivado, referencia }: CampoProps) {
  const idMensaje = error ? `${id}-error` : ayuda ? `${id}-ayuda` : undefined
  const comunes = {
    id,
    className: 'campo',
    value: valor,
    placeholder,
    disabled: desactivado,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': idMensaje,
  } as const
  return (
    <div className="formulario__grupo">
      <label htmlFor={id} className="formulario__etiqueta">
        {etiqueta}
      </label>
      {multilinea ? (
        <textarea {...comunes} onChange={(e: ChangeEvent<HTMLTextAreaElement>) => onCambiar(e.target.value)} />
      ) : (
        <input {...comunes} ref={referencia} type={tipo} autoComplete={autoComplete} onChange={(e) => onCambiar(e.target.value)} />
      )}
      {error ? (
        <p id={`${id}-error`} className="formulario__error">
          {error}
        </p>
      ) : (
        ayuda && (
          <p id={`${id}-ayuda`} className="formulario__ayuda">
            {ayuda}
          </p>
        )
      )}
    </div>
  )
}
