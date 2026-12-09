import { useEffect, useRef, useState } from 'react'
import { ErrorServicio } from '../services/errores'

/** Resultado de una operación que puede fallar: así los componentes no necesitan try/catch. */
export type Resultado<T> = { ok: true; valor: T } | { ok: false; error: string; campos: Record<string, string> }

export function mensajeDeError(error: unknown): string {
  return error instanceof Error ? error.message : 'Ha ocurrido un error inesperado.'
}

/** Ejecuta una operación del service y convierte el error en un resultado. */
export async function ejecutar<T>(accion: () => Promise<T>): Promise<Resultado<T>> {
  try {
    return { ok: true, valor: await accion() }
  } catch (error) {
    return { ok: false, error: mensajeDeError(error), campos: error instanceof ErrorServicio ? error.campos : {} }
  }
}

/**
 * Carga datos de un service y gestiona los tres estados: cargando, error y datos.
 * `recargar()` vuelve a pedirlos (por ejemplo tras crear o eliminar algo).
 */
export function useRecurso<T>(cargar: () => Promise<T>, inicial: T, dependencias: readonly unknown[]) {
  const [datos, setDatos] = useState<T>(inicial)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [version, setVersion] = useState(0)
  const recarga = useRef(false)

  useEffect(() => {
    let activo = true
    if (!recarga.current) setCargando(true) // al recargar se conservan los datos en pantalla
    recarga.current = false
    cargar()
      .then((resultado) => {
        if (!activo) return
        setDatos(resultado)
        setError(null)
      })
      .catch((e: unknown) => {
        if (activo) setError(mensajeDeError(e))
      })
      .finally(() => {
        if (activo) setCargando(false)
      })
    return () => {
      activo = false
    }
    // eslint-disable-next-line -- `cargar` cambia en cada render; las dependencias reales se pasan aparte
  }, [...dependencias, version])

  function recargar() {
    recarga.current = true
    setVersion((v) => v + 1)
  }

  return { datos, cargando, error, recargar }
}
