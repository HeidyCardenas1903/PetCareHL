import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { FormularioServicio } from './FormularioServicio'

const porDefecto = { dias: [1, 2, 3, 4, 5], desde: '09:00', hasta: '18:00', especies: [] as never[] }

describe('FormularioServicio', () => {
  it('no publica sin precio ni especie y avisa de lo que falta', async () => {
    const onGuardar = vi.fn()
    render(<FormularioServicio porDefecto={porDefecto} onGuardar={onGuardar} onCancelar={vi.fn()} />)
    await userEvent.type(screen.getByLabelText('Nombre del servicio'), 'Consulta veterinaria')
    await userEvent.click(screen.getByRole('button', { name: 'Publicar servicio' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Completa los campos obligatorios')
    expect(screen.getByText('El precio es obligatorio. Introduce un importe en EUR.')).toBeInTheDocument()
    expect(screen.getByText('Selecciona al menos una especie para este servicio.')).toBeInTheDocument()
    expect(onGuardar).not.toHaveBeenCalled()
  })

  it('publica un servicio completo', async () => {
    const onGuardar = vi.fn().mockResolvedValue({ ok: true, valor: null })
    render(<FormularioServicio porDefecto={porDefecto} onGuardar={onGuardar} onCancelar={vi.fn()} />)
    await userEvent.type(screen.getByLabelText('Nombre del servicio'), 'Consulta veterinaria')
    await userEvent.type(screen.getByLabelText('Precio por consulta *'), '35,00')
    await userEvent.click(screen.getByLabelText('Perros'))
    await userEvent.click(screen.getByRole('button', { name: 'Publicar servicio' }))
    expect(onGuardar).toHaveBeenCalledWith(expect.objectContaining({ nombre: 'Consulta veterinaria', precio: 35, especies: ['perro'], duracion: 30 }), 'publicado')
  })

  it('guarda un borrador con solo el nombre', async () => {
    const onGuardar = vi.fn().mockResolvedValue({ ok: true, valor: null })
    render(<FormularioServicio porDefecto={porDefecto} onGuardar={onGuardar} onCancelar={vi.fn()} />)
    await userEvent.type(screen.getByLabelText('Nombre del servicio'), 'Vacunación')
    await userEvent.click(screen.getByRole('button', { name: 'Guardar borrador' }))
    expect(onGuardar).toHaveBeenCalledWith(expect.objectContaining({ nombre: 'Vacunación', precio: null }), 'borrador')
  })

  it('muestra una vista previa que se actualiza al escribir', async () => {
    render(<FormularioServicio porDefecto={porDefecto} onGuardar={vi.fn()} onCancelar={vi.fn()} />)
    await userEvent.type(screen.getByLabelText('Nombre del servicio'), 'Baño')
    await userEvent.type(screen.getByLabelText('Precio por consulta *'), '25')
    const vista = screen.getByLabelText('Vista previa')
    expect(vista).toHaveTextContent('Baño')
    expect(vista).toHaveTextContent('25,00 €')
  })
})
