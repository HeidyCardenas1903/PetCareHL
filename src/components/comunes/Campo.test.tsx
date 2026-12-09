import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'
import { Campo } from './Campo'
import { CampoSelect } from './CampoSelect'
import { GrupoOpciones } from './GrupoOpciones'
import { Mensaje } from './Mensaje'

describe('Campo', () => {
  it('conecta etiqueta y campo y avisa de los cambios', async () => {
    const onCambiar = vi.fn()
    render(<Campo id="nombre" etiqueta="Nombre" valor="" onCambiar={onCambiar} />)
    await userEvent.type(screen.getByLabelText('Nombre'), 'A')
    expect(onCambiar).toHaveBeenCalledWith('A')
    expect(screen.getByLabelText('Nombre')).not.toHaveAttribute('aria-invalid')
  })

  it('muestra la ayuda cuando no hay error', () => {
    render(<Campo id="c" etiqueta="Contraseña" tipo="password" valor="" onCambiar={vi.fn()} ayuda="Mínimo 8 caracteres" />)
    expect(screen.getByLabelText('Contraseña')).toHaveAccessibleDescription('Mínimo 8 caracteres')
  })

  it('el error sustituye a la ayuda y marca el campo como inválido', () => {
    render(<Campo id="c" etiqueta="Correo" valor="x" onCambiar={vi.fn()} ayuda="Ayuda" error="Escribe un correo válido" />)
    const campo = screen.getByLabelText('Correo')
    expect(campo).toHaveAttribute('aria-invalid', 'true')
    expect(campo).toHaveAccessibleDescription('Escribe un correo válido')
    expect(screen.queryByText('Ayuda')).not.toBeInTheDocument()
  })

  it('puede ser un área de texto y avisa de los cambios', async () => {
    const onCambiar = vi.fn()
    render(<Campo id="d" etiqueta="Descripción" valor="" onCambiar={onCambiar} multilinea />)
    const area = screen.getByLabelText('Descripción')
    expect(area.tagName).toBe('TEXTAREA')
    await userEvent.type(area, 'Hola')
    expect(onCambiar).toHaveBeenLastCalledWith('a')
  })

  it('puede estar desactivado y exponer una referencia', () => {
    const ref = createRef<HTMLInputElement>()
    render(<Campo id="x" etiqueta="X" valor="" onCambiar={vi.fn()} desactivado referencia={ref} placeholder="pista" />)
    expect(screen.getByLabelText('X')).toBeDisabled()
    expect(ref.current).toBe(screen.getByLabelText('X'))
    expect(screen.getByPlaceholderText('pista')).toBeInTheDocument()
  })
})

describe('CampoSelect', () => {
  const opciones = [{ valor: 'a', texto: 'Opción A' }, { valor: 'b', texto: 'Opción B' }]

  it('elige una opción y muestra el marcador de posición', async () => {
    const onCambiar = vi.fn()
    render(<CampoSelect id="s" etiqueta="Elige" valor="" onCambiar={onCambiar} opciones={opciones} placeholder="Selecciona" />)
    expect(screen.getByRole('option', { name: 'Selecciona' })).toBeInTheDocument()
    await userEvent.selectOptions(screen.getByLabelText('Elige'), 'b')
    expect(onCambiar).toHaveBeenCalledWith('b')
  })

  it('sin marcador de posición solo muestra las opciones, y puede mostrar ayuda o error', () => {
    const { rerender } = render(<CampoSelect id="s" etiqueta="Elige" valor="a" onCambiar={vi.fn()} opciones={opciones} ayuda="Pista" />)
    expect(screen.getAllByRole('option')).toHaveLength(2)
    expect(screen.getByText('Pista')).toBeInTheDocument()
    rerender(<CampoSelect id="s" etiqueta="Elige" valor="a" onCambiar={vi.fn()} opciones={opciones} ayuda="Pista" error="Obligatorio" />)
    expect(screen.getByLabelText('Elige')).toHaveAccessibleDescription('Obligatorio')
    expect(screen.queryByText('Pista')).not.toBeInTheDocument()
  })
})

describe('GrupoOpciones', () => {
  const opciones = [{ valor: 1, texto: 'Lun' }, { valor: 2, texto: 'Mar' }]

  it('añade y quita valores al marcar y desmarcar', async () => {
    const onCambiar = vi.fn()
    render(<GrupoOpciones leyenda="Días" opciones={opciones} seleccionadas={[1]} onCambiar={onCambiar} />)
    expect(screen.getByLabelText('Lun')).toBeChecked()
    await userEvent.click(screen.getByLabelText('Mar'))
    expect(onCambiar).toHaveBeenLastCalledWith([1, 2])
    await userEvent.click(screen.getByLabelText('Lun'))
    expect(onCambiar).toHaveBeenLastCalledWith([])
  })

  it('muestra el error del grupo', () => {
    render(<GrupoOpciones leyenda="Días" opciones={opciones} seleccionadas={[]} onCambiar={vi.fn()} error="Elige al menos un día" />)
    expect(screen.getByText('Elige al menos un día')).toBeInTheDocument()
  })
})

describe('Mensaje', () => {
  it('los errores usan role=alert y el resto role=status', () => {
    const { rerender } = render(<Mensaje tipo="error" titulo="Fallo">Detalle</Mensaje>)
    expect(screen.getByRole('alert')).toHaveTextContent('Fallo')
    rerender(<Mensaje tipo="exito" titulo="Hecho">Detalle</Mensaje>)
    expect(screen.getByRole('status')).toHaveTextContent('Hecho')
  })

  it('el título y el contenido son opcionales', () => {
    const { container, rerender } = render(<Mensaje tipo="info">Solo texto</Mensaje>)
    expect(screen.getByText('Solo texto')).toBeInTheDocument()
    expect(container.querySelector('.mensaje__titulo')).toBeNull()
    rerender(<Mensaje tipo="aviso" titulo="Solo título" />)
    expect(screen.getByText('Solo título')).toBeInTheDocument()
  })
})
