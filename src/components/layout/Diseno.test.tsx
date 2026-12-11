import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { CLAVES } from '../../services/almacenamiento'
import { iniciarSesionDemo, renderApp } from '../../test/utilidades'

describe('Diseño común (barra, contenido y pie)', () => {
  it('muestra el menú público y el aviso de datos de demostración', () => {
    renderApp('/')
    expect(within(screen.getByRole('banner')).getByRole('link', { name: 'Iniciar sesión' })).toBeInTheDocument()
    expect(screen.getByText(/Datos de demostración · Precios orientativos en EUR, no verificados/)).toBeInTheDocument()
  })

  it('restablecer pide confirmación y, si se cancela, no borra nada', async () => {
    iniciarSesionDemo('u-ana')
    localStorage.setItem(CLAVES.mascotas, '[]')
    vi.spyOn(window, 'confirm').mockReturnValue(false)
    renderApp('/propietario/perfil')
    await userEvent.click(screen.getByRole('button', { name: 'Restablecer datos de demostración' }))
    expect(localStorage.getItem(CLAVES.mascotas)).toBe('[]')
    expect(screen.getByRole('heading', { name: 'Perfil de propietario' })).toBeInTheDocument()
  })

  it('al confirmar borra los datos guardados, cierra la sesión y vuelve al inicio', async () => {
    iniciarSesionDemo('u-ana')
    localStorage.setItem(CLAVES.mascotas, '[]')
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    renderApp('/propietario/perfil')
    await userEvent.click(screen.getByRole('button', { name: 'Restablecer datos de demostración' }))
    expect(await screen.findByRole('heading', { name: /El punto de encuentro/ })).toBeInTheDocument()
    expect(localStorage.getItem(CLAVES.mascotas)).toBeNull()
    expect(localStorage.getItem(CLAVES.sesion)).toBeNull()
  })
})

describe('RutaProtegida', () => {
  it('una ruta de proveedor sin sesión lleva al login con la pestaña de proveedor', () => {
    renderApp('/proveedor/catalogo')
    expect(screen.getByRole('button', { name: 'Soy Proveedor' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('una ruta de propietario sin sesión lleva al login con la pestaña de propietario', () => {
    renderApp('/propietario/mascotas')
    expect(screen.getByRole('button', { name: 'Soy Propietario' })).toHaveAttribute('aria-pressed', 'true')
  })
})

describe('Diseño según la sesión', () => {
  it('con sesión usa el menú lateral y «Salir» cierra la sesión y vuelve a la landing', async () => {
    iniciarSesionDemo('u-ana')
    renderApp('/propietario/mascotas')
    expect(screen.queryByRole('banner')).not.toBeInTheDocument()
    expect(screen.getByRole('complementary')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Salir' }))
    expect(await screen.findByRole('heading', { name: /El punto de encuentro/ })).toBeInTheDocument()
    expect(localStorage.getItem(CLAVES.sesion)).toBeNull()
    expect(within(screen.getByRole('banner')).getByRole('link', { name: 'Iniciar sesión' })).toBeInTheDocument()
  })

  it('en la landing se ve la barra pública aunque haya sesión, con acceso al panel', () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/')
    expect(within(screen.getByRole('banner')).getByRole('link', { name: 'Ir a mi panel' })).toHaveAttribute('href', '/proveedor/agenda')
  })
})

describe('Pie de página público', () => {
  it('también permite restablecer los datos de demostración', async () => {
    localStorage.setItem(CLAVES.mascotas, '[]')
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    renderApp('/servicios')
    await userEvent.click(within(screen.getByRole('contentinfo')).getByRole('button', { name: 'Restablecer datos de demostración' }))
    expect(await screen.findByRole('heading', { name: /El punto de encuentro/ })).toBeInTheDocument()
    expect(localStorage.getItem(CLAVES.mascotas)).toBeNull()
  })
})
