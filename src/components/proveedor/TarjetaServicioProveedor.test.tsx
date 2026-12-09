import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { serviciosIniciales } from '../../data/serviciosIniciales'
import type { Servicio } from '../../types/servicio'
import { TarjetaServicioProveedor } from './TarjetaServicioProveedor'

const publicado = serviciosIniciales[0]
const borrador: Servicio = { ...publicado, id: 'b', nombre: 'Borrador X', precio: null, especies: [], estado: 'borrador' }

describe('TarjetaServicioProveedor', () => {
  it('un servicio publicado muestra precio, duración, especies y días, sin botón Publicar', () => {
    render(<TarjetaServicioProveedor servicio={publicado} onEditar={vi.fn()} onEliminar={vi.fn()} onPublicar={vi.fn()} />)
    expect(screen.getByText('Publicado')).toBeInTheDocument()
    expect(screen.getByText(/35,00 € · 30 min · Perros y Gatos · Lunes a viernes/)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /^Publicar/ })).not.toBeInTheDocument()
  })

  it('un borrador sin precio ni especies lo indica y ofrece publicarlo', () => {
    render(<TarjetaServicioProveedor servicio={borrador} onEditar={vi.fn()} onEliminar={vi.fn()} onPublicar={vi.fn()} />)
    expect(screen.getByText('Borrador')).toBeInTheDocument()
    expect(screen.getByText(/Sin precio · 30 min · Sin especies/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Publicar Borrador X' })).toBeInTheDocument()
  })

  it('cada botón llama a su acción con el servicio', async () => {
    const onEditar = vi.fn()
    const onEliminar = vi.fn()
    const onPublicar = vi.fn()
    render(<TarjetaServicioProveedor servicio={borrador} onEditar={onEditar} onEliminar={onEliminar} onPublicar={onPublicar} />)
    await userEvent.click(screen.getByRole('button', { name: 'Editar Borrador X' }))
    await userEvent.click(screen.getByRole('button', { name: 'Eliminar Borrador X' }))
    await userEvent.click(screen.getByRole('button', { name: 'Publicar Borrador X' }))
    expect(onEditar).toHaveBeenCalledWith(borrador)
    expect(onEliminar).toHaveBeenCalledWith(borrador)
    expect(onPublicar).toHaveBeenCalledWith(borrador)
  })
})
