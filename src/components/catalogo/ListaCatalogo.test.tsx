import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { proveedoresIniciales } from '../../data/proveedoresIniciales'
import { serviciosIniciales } from '../../data/serviciosIniciales'
import { renderConRouter } from '../../test/utilidades'
import { FiltroEspecies } from './FiltroEspecies'
import { ListaCatalogo } from './ListaCatalogo'

const items = proveedoresIniciales.map((proveedor) => ({ proveedor, servicios: serviciosIniciales.filter((s) => s.proveedorId === proveedor.id) }))

describe('catálogo', () => {
  it('muestra nombre, precios, horario y especies de cada proveedor', () => {
    renderConRouter(<ListaCatalogo items={items} filtro="todas" onVerTodas={vi.fn()} />)
    const olmo = screen.getByRole('article', { name: 'Clínica Olmo' })
    expect(olmo).toHaveTextContent('30,00 € · 35,00 €')
    expect(olmo).toHaveTextContent('Lun a vie 09:00–18:00')
    expect(olmo).toHaveTextContent('Perros y Gatos')
    expect(screen.getByRole('article', { name: 'El Patio Guardería' })).toHaveTextContent('Sin servicios publicados')
  })

  it('cada tarjeta enlaza a la ficha del proveedor', () => {
    renderConRouter(<ListaCatalogo items={items} filtro="todas" onVerTodas={vi.fn()} />)
    expect(screen.getByRole('link', { name: 'Ver más de Mimo Peluquería' })).toHaveAttribute('href', '/servicios/p-mimo')
  })

  it('muestra un mensaje cuando no hay resultados', async () => {
    const onVerTodas = vi.fn()
    renderConRouter(<ListaCatalogo items={[]} filtro="ave" onVerTodas={onVerTodas} />)
    expect(screen.getByText('Sin resultados para aves')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Ver todas las especies' }))
    expect(onVerTodas).toHaveBeenCalled()
  })

  it('el filtro permite elegir cada especie', async () => {
    const onCambiar = vi.fn()
    renderConRouter(<FiltroEspecies filtro="todas" onCambiar={onCambiar} />)
    expect(screen.getByRole('button', { name: 'Todas' })).toHaveAttribute('aria-pressed', 'true')
    await userEvent.click(screen.getByRole('button', { name: 'Gatos' }))
    expect(onCambiar).toHaveBeenCalledWith('gato')
  })
})
