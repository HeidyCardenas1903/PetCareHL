import { screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { proveedoresIniciales } from '../data/proveedoresIniciales'
import { renderApp } from '../test/utilidades'

describe('InicioPage (landing)', () => {
  afterEach(() => {
    // jsdom no implementa scrollIntoView: se quita el simulado de la prueba que lo define
    delete (Element.prototype as Partial<Element>).scrollIntoView
  })

  it('presenta PetCare como intermediario con las cinco secciones del menú', () => {
    renderApp('/')
    expect(screen.getByRole('heading', { level: 1, name: /El punto de encuentro/ })).toBeInTheDocument()
    for (const [id, titulo] of [
      ['conoce', /El punto de encuentro/],
      ['servicios', 'Cuidados para cada momento de tu mascota'],
      ['como-funciona', 'Reservar toma tres pasos'],
      ['proveedores', '¿Tienes una veterinaria, peluquería o guardería?'],
      ['ayuda', 'Preguntas frecuentes'],
    ] as const) {
      const seccion = document.getElementById(id) as HTMLElement
      expect(within(seccion).getByRole('heading', { name: titulo })).toBeInTheDocument()
    }
  })

  it('lleva al catálogo, al registro de proveedores y a la ficha de cada proveedor', () => {
    renderApp('/')
    expect(screen.getByRole('link', { name: 'Explorar servicios' })).toHaveAttribute('href', '/servicios')
    expect(screen.getByRole('link', { name: 'Registrar mi negocio' })).toHaveAttribute('href', '/registro?rol=proveedor')
    expect(screen.getByRole('link', { name: 'Ver todo el catálogo' })).toHaveAttribute('href', '/servicios')
    for (const p of proveedoresIniciales) expect(screen.getByRole('link', { name: new RegExp(p.nombreComercial) })).toHaveAttribute('href', `/servicios/${p.id}`)
    expect(screen.getAllByRole('group').length).toBe(6) // preguntas frecuentes desplegables
  })

  it('baja a la sección indicada en el enlace', () => {
    const desplazar = vi.fn()
    Element.prototype.scrollIntoView = desplazar
    renderApp('/#como-funciona')
    expect(desplazar).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' })
  })

  it('sin hash no desplaza la página', () => {
    const desplazar = vi.fn()
    Element.prototype.scrollIntoView = desplazar
    renderApp('/')
    expect(desplazar).not.toHaveBeenCalled()
  })
})
