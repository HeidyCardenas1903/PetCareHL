import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { usuariosIniciales } from '../../data/usuariosIniciales'
import { renderConRouter } from '../../test/utilidades'
import { SECCIONES_LANDING } from '../../utils/navegacion'
import { BarraNavegacion } from './BarraNavegacion'

describe('BarraNavegacion (pública)', () => {
  it('enlaza las cinco secciones de la landing y el inicio de sesión', () => {
    renderConRouter(<BarraNavegacion usuario={null} />)
    const menu = screen.getByRole('navigation', { name: 'Principal' })
    expect(within(menu).getAllByRole('link').map((a) => a.textContent)).toEqual(['Conoce PetCare', 'Servicios', 'Cómo funciona', 'Para proveedores', 'Ayuda'])
    for (const s of SECCIONES_LANDING) expect(within(menu).getByRole('link', { name: s.texto })).toHaveAttribute('href', `/#${s.id}`)
    expect(screen.getByRole('link', { name: 'Iniciar sesión' })).toHaveAttribute('href', '/login')
  })

  it('marca «Conoce PetCare» en el inicio y la sección del hash cuando hay uno', () => {
    renderConRouter(<BarraNavegacion usuario={null} />, '/#servicios')
    expect(screen.getByRole('link', { name: 'Servicios' })).toHaveAttribute('aria-current', 'location')
    expect(screen.getByRole('link', { name: 'Conoce PetCare' })).not.toHaveAttribute('aria-current')
  })

  it('sin hash en el inicio, la sección activa es «Conoce PetCare»; fuera del inicio, ninguna', () => {
    const { unmount } = renderConRouter(<BarraNavegacion usuario={null} />, '/')
    expect(screen.getByRole('link', { name: 'Conoce PetCare' })).toHaveAttribute('aria-current', 'location')
    unmount()
    renderConRouter(<BarraNavegacion usuario={null} />, '/login')
    expect(screen.getByRole('link', { name: 'Conoce PetCare' })).not.toHaveAttribute('aria-current')
  })

  it('el botón «Menú» abre y cierra el menú en el celular', async () => {
    renderConRouter(<BarraNavegacion usuario={null} />)
    const boton = screen.getByRole('button', { name: 'Menú' })
    expect(boton).toHaveAttribute('aria-expanded', 'false')
    await userEvent.click(boton)
    expect(screen.getByRole('button', { name: 'Cerrar menú' })).toHaveAttribute('aria-expanded', 'true')
    await userEvent.click(screen.getByRole('link', { name: 'Ayuda' }))
    expect(screen.getByRole('button', { name: 'Menú' })).toHaveAttribute('aria-expanded', 'false')
  })

  it('con sesión iniciada ofrece volver al panel del perfil', () => {
    renderConRouter(<BarraNavegacion usuario={usuariosIniciales[3]} />)
    expect(screen.getByRole('link', { name: 'Ir a mi panel' })).toHaveAttribute('href', '/proveedor/agenda')
    expect(screen.queryByRole('link', { name: 'Iniciar sesión' })).not.toBeInTheDocument()
  })
})
