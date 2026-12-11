import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { usuariosIniciales } from '../../data/usuariosIniciales'
import { renderConRouter } from '../../test/utilidades'
import { iniciales } from '../../utils/navegacion'
import { MenuLateral } from './MenuLateral'

const ana = usuariosIniciales[0]
const elena = usuariosIniciales[3]

describe('MenuLateral (con sesión)', () => {
  it('calcula las iniciales sin contar los títulos abreviados', () => {
    expect(iniciales('Ana García')).toBe('AG')
    expect(iniciales('Dra. Elena Martín')).toBe('EM')
    expect(iniciales('  laura  ')).toBe('L')
  })

  it('el propietario ve sus secciones con iconos', () => {
    renderConRouter(<MenuLateral usuario={ana} onSalir={vi.fn()} onRestablecer={vi.fn()} />, '/propietario/mascotas')
    const menu = screen.getByRole('navigation', { name: 'Principal' })
    expect(within(menu).getAllByRole('link').map((a) => a.textContent)).toEqual(['Buscar servicios', 'Mis solicitudes', 'Mis mascotas', 'Mi perfil', 'Ayuda'])
    expect(within(menu).getByRole('link', { name: 'Mis mascotas' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByText('Panel del propietario')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Mi cuenta: Ana García' })).toHaveAttribute('href', '/propietario/cuenta')
    expect(screen.getByText('AG')).toBeInTheDocument()
  })

  it('el proveedor ve su agenda y su catálogo; «Mi catálogo» no se marca al publicar', () => {
    renderConRouter(<MenuLateral usuario={elena} onSalir={vi.fn()} onRestablecer={vi.fn()} />, '/proveedor/catalogo/nuevo')
    const menu = screen.getByRole('navigation', { name: 'Principal' })
    expect(within(menu).getAllByRole('link').map((a) => a.textContent)).toEqual(['Mi agenda', 'Mi catálogo', 'Publicar servicio', 'Mi perfil', 'Ayuda'])
    expect(within(menu).getByRole('link', { name: 'Publicar servicio' })).toHaveAttribute('aria-current', 'page')
    expect(within(menu).getByRole('link', { name: 'Mi catálogo' })).not.toHaveAttribute('aria-current')
    expect(screen.getByText('Panel profesional')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Mi cuenta: Dra. Elena Martín' })).toHaveAttribute('href', '/proveedor/cuenta')
  })

  it('avisa al salir y al restablecer', async () => {
    const onSalir = vi.fn()
    const onRestablecer = vi.fn()
    renderConRouter(<MenuLateral usuario={ana} onSalir={onSalir} onRestablecer={onRestablecer} />)
    await userEvent.click(screen.getByRole('button', { name: 'Salir' }))
    await userEvent.click(screen.getByRole('button', { name: 'Restablecer datos de demostración' }))
    expect(onSalir).toHaveBeenCalledOnce()
    expect(onRestablecer).toHaveBeenCalledOnce()
  })
})
