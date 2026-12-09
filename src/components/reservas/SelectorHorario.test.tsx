import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { SelectorHorario } from './SelectorHorario'

const franjas = [{ hora: '09:00', disponible: true }, { hora: '09:30', disponible: false }, { hora: '10:00', disponible: true }]

describe('SelectorHorario', () => {
  it('bloquea las franjas ocupadas', () => {
    render(<SelectorHorario fecha="2026-11-18" duracion={30} franjas={franjas} cargando={false} seleccionada="" onSeleccionar={vi.fn()} />)
    expect(screen.getByRole('button', { name: '09:30' })).toBeDisabled()
    expect(screen.getByRole('button', { name: '09:00' })).toBeEnabled()
    expect(screen.getByText(/Miércoles 18 de noviembre/)).toBeInTheDocument()
  })

  it('selecciona una franja libre y marca la elegida', async () => {
    const onSeleccionar = vi.fn()
    const { rerender } = render(<SelectorHorario fecha="2026-11-18" duracion={30} franjas={franjas} cargando={false} seleccionada="" onSeleccionar={onSeleccionar} />)
    await userEvent.click(screen.getByRole('button', { name: '10:00' }))
    expect(onSeleccionar).toHaveBeenCalledWith('10:00')
    rerender(<SelectorHorario fecha="2026-11-18" duracion={30} franjas={franjas} cargando={false} seleccionada="10:00" onSeleccionar={onSeleccionar} />)
    expect(screen.getByRole('button', { name: '10:00' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('avisa cuando no hay horarios', () => {
    render(<SelectorHorario fecha="2026-11-18" duracion={30} franjas={[{ hora: '09:00', disponible: false }]} cargando={false} seleccionada="" onSeleccionar={vi.fn()} />)
    expect(screen.getByText(/No hay horarios disponibles/)).toBeInTheDocument()
  })
})
