import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { Calendario } from './Calendario'

describe('Calendario', () => {
  it('muestra el mes de la fecha seleccionada y marca el día', () => {
    render(<Calendario seleccionada="2026-11-18" onSeleccionar={vi.fn()} esElegible={() => true} />)
    expect(screen.getByText('Noviembre 2026')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Miércoles 18 de noviembre' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('desactiva los días no elegibles y permite elegir los demás', async () => {
    const onSeleccionar = vi.fn()
    render(<Calendario seleccionada="2026-11-18" onSeleccionar={onSeleccionar} esElegible={(f) => f !== '2026-11-21'} />)
    expect(screen.getByRole('button', { name: 'Sábado 21 de noviembre' })).toBeDisabled()
    await userEvent.click(screen.getByRole('button', { name: 'Jueves 19 de noviembre' }))
    expect(onSeleccionar).toHaveBeenCalledWith('2026-11-19')
  })

  it('cambia de mes', async () => {
    render(<Calendario seleccionada="2026-11-18" onSeleccionar={vi.fn()} esElegible={() => true} />)
    await userEvent.click(screen.getByRole('button', { name: 'Mes siguiente' }))
    expect(screen.getByText('Diciembre 2026')).toBeInTheDocument()
  })
})
