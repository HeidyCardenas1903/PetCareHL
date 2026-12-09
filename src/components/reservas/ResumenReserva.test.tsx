import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { ResumenReserva } from './ResumenReserva'

const props = { proveedorNombre: 'Clínica Olmo', servicioNombre: 'Consulta veterinaria', fecha: '2026-11-18', hora: '10:30', duracion: 30, mascota: 'Luna · Perro', precio: 35 }

describe('ResumenReserva', () => {
  it('resume la solicitud completa', () => {
    render(<ResumenReserva {...props} />)
    const resumen = screen.getByLabelText('Tu solicitud')
    expect(resumen).toHaveTextContent('Clínica Olmo')
    expect(resumen).toHaveTextContent('18 nov 2026')
    expect(resumen).toHaveTextContent('10:30–11:00')
    expect(resumen).toHaveTextContent('Luna · Perro')
    expect(resumen).toHaveTextContent('35,00 €')
    expect(resumen).toHaveTextContent('Pendiente de confirmación')
    expect(resumen).toHaveTextContent('No se realiza ningún cobro')
  })

  it('mientras falte la hora o la mascota lo indica', () => {
    render(<ResumenReserva {...props} hora="" mascota="" />)
    expect(screen.getAllByText('Sin elegir')).toHaveLength(2)
  })

  it('si el precio no está definido lo indica', () => {
    render(<ResumenReserva {...props} precio={null} />)
    expect(screen.getByText('Sin precio')).toBeInTheDocument()
  })
})
