import { describe, expect, it } from 'vitest'
import * as catalogo from './catalogoService'

describe('catalogoService', () => {
  it('lista los cuatro proveedores sin filtro', async () => {
    expect(await catalogo.listar()).toHaveLength(4)
  })

  it('filtra por especie', async () => {
    expect((await catalogo.listar('gato')).map((i) => i.proveedor.nombreComercial)).toEqual(['Clínica Olmo'])
    expect((await catalogo.listar('perro')).map((i) => i.proveedor.id)).toEqual(['p-olmo', 'p-mimo', 'p-patio'])
  })

  it('no devuelve proveedores para aves', async () => {
    expect(await catalogo.listar('ave')).toEqual([])
  })

  it('la ficha de El Patio no tiene servicios publicados', async () => {
    expect((await catalogo.obtenerFicha('p-patio')).servicios).toEqual([])
    expect((await catalogo.obtenerFicha('p-olmo')).servicios).toHaveLength(2)
    await expect(catalogo.obtenerFicha('x')).rejects.toMatchObject({ codigo: 'NO_ENCONTRADO' })
  })
})
