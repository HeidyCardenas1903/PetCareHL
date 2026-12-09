import { act, renderHook, waitFor } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ErrorServicio } from '../services/errores'
import { ejecutar, mensajeDeError, useRecurso } from './useRecurso'

describe('ejecutar y mensajeDeError', () => {
  it('devuelve ok con el valor', async () => {
    expect(await ejecutar(async () => 5)).toEqual({ ok: true, valor: 5 })
  })
  it('convierte un ErrorServicio en resultado con campos', async () => {
    const r = await ejecutar(async () => {
      throw new ErrorServicio('VALIDACION', 'Falta', { a: 'x' })
    })
    expect(r).toEqual({ ok: false, error: 'Falta', campos: { a: 'x' } })
  })
  it('un error cualquiera no trae campos y uno que no es Error usa el mensaje genérico', async () => {
    expect(await ejecutar(async () => { throw new Error('boom') })).toEqual({ ok: false, error: 'boom', campos: {} })
    expect(mensajeDeError('texto')).toBe('Ha ocurrido un error inesperado.')
  })
})

describe('useRecurso', () => {
  it('carga los datos y pasa de cargando a listo', async () => {
    const { result } = renderHook(() => useRecurso(async () => ['a'], [] as string[], []))
    expect(result.current.cargando).toBe(true)
    await waitFor(() => expect(result.current.cargando).toBe(false))
    expect(result.current.datos).toEqual(['a'])
    expect(result.current.error).toBeNull()
  })

  it('expone el error si la carga falla y lo limpia al recargar con éxito', async () => {
    let falla = true
    const { result } = renderHook(() =>
      useRecurso(async () => {
        if (falla) throw new Error('No se pudo cargar')
        return 'ok'
      }, '', []),
    )
    await waitFor(() => expect(result.current.error).toBe('No se pudo cargar'))
    expect(result.current.cargando).toBe(false)
    falla = false
    act(() => result.current.recargar())
    await waitFor(() => expect(result.current.datos).toBe('ok'))
    expect(result.current.error).toBeNull()
  })

  it('al recargar conserva los datos en pantalla (no vuelve a "cargando")', async () => {
    let n = 0
    const { result } = renderHook(() => useRecurso(async () => ++n, 0, []))
    await waitFor(() => expect(result.current.datos).toBe(1))
    act(() => result.current.recargar())
    expect(result.current.cargando).toBe(false)
    await waitFor(() => expect(result.current.datos).toBe(2))
  })

  it('vuelve a cargar cuando cambian las dependencias', async () => {
    const { result, rerender } = renderHook(({ id }) => useRecurso(async () => `dato-${id}`, '', [id]), { initialProps: { id: 1 } })
    await waitFor(() => expect(result.current.datos).toBe('dato-1'))
    rerender({ id: 2 })
    expect(result.current.cargando).toBe(true)
    await waitFor(() => expect(result.current.datos).toBe('dato-2'))
  })

  it('ignora una respuesta tardía si el componente se desmontó o la petición quedó vieja', async () => {
    let resolver: (v: string) => void = () => undefined
    const { result, unmount } = renderHook(() => useRecurso(() => new Promise<string>((r) => { resolver = r }), 'inicial', []))
    unmount()
    resolver('tarde')
    await Promise.resolve()
    expect(result.current.datos).toBe('inicial')

    let rechazar: (e: Error) => void = () => undefined
    const segundo = renderHook(() => useRecurso(() => new Promise<string>((_, r) => { rechazar = r }), 'inicial', []))
    segundo.unmount()
    rechazar(new Error('tarde'))
    await Promise.resolve()
    expect(segundo.result.current.error).toBeNull()
  })
})
