import { screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi, type Mock } from 'vitest'
import type { Resultado } from '../../hooks/useRecurso'
import type { DatosReserva } from '../../types/reserva'
import { mascotasIniciales } from '../../data/mascotasIniciales'
import { proveedoresIniciales } from '../../data/proveedoresIniciales'
import { serviciosIniciales } from '../../data/serviciosIniciales'
import { renderConRouter, diaLaborableFuturo } from '../../test/utilidades'
import type { Mascota } from '../../types/mascota'
import { FormularioReserva } from './FormularioReserva'

const proveedor = proveedoresIniciales[0] // Clínica Olmo: perros y gatos
const servicio = serviciosIniciales[0] // Consulta veterinaria
const luna = mascotasIniciales[0]
const milo = mascotasIniciales[1]
const toby = mascotasIniciales[2]
const loro: Mascota = { id: 'm-loro', propietarioId: 'u-ana', nombre: 'Rio', especie: 'ave', edad: 4 }
const franjas = [{ hora: '16:00', disponible: true }, { hora: '16:30', disponible: false }]
const fecha = diaLaborableFuturo()

type Enviar = (datos: DatosReserva) => Promise<Resultado<unknown>>
const enviarOk = () => vi.fn<Enviar>().mockResolvedValue({ ok: true, valor: null })
const enviarError = (error: string) => vi.fn<Enviar>().mockResolvedValue({ ok: false, error, campos: {} })

function dibujar(opciones: { mascotas?: Mascota[]; onEnviar?: Mock<Enviar>; onCambiarFecha?: Mock<(fecha: string) => void>; onHorarioOcupado?: Mock<() => void> } = {}) {
  const props = {
    proveedor, servicio, mascotas: opciones.mascotas ?? [luna, milo], fecha, franjas, cargandoFranjas: false,
    onCambiarFecha: opciones.onCambiarFecha ?? vi.fn<(fecha: string) => void>(),
    onEnviar: opciones.onEnviar ?? enviarOk(),
    onHorarioOcupado: opciones.onHorarioOcupado ?? vi.fn<() => void>(),
  }
  return { ...renderConRouter(<FormularioReserva {...props} />), props }
}

describe('FormularioReserva', () => {
  it('sin mascotas registradas invita a registrar una', () => {
    dibujar({ mascotas: [] })
    expect(screen.getByText('Aún no tienes mascotas registradas')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ir a Mis mascotas' })).toHaveAttribute('href', '/propietario/mascotas')
    expect(screen.queryByRole('button', { name: 'Enviar solicitud' })).not.toBeInTheDocument()
  })

  it('si ninguna mascota es de una especie atendida lo explica', () => {
    dibujar({ mascotas: [loro] })
    expect(screen.getByText('Este servicio no atiende a tus mascotas')).toBeInTheDocument()
    expect(screen.getByText(/Clínica Olmo atiende a otras especies/)).toBeInTheDocument()
  })

  it('solo ofrece las mascotas compatibles y avisa de las que no lo son', () => {
    dibujar({ mascotas: [luna, loro] })
    expect(screen.getByRole('option', { name: 'Luna · Perro' })).toBeInTheDocument()
    expect(screen.queryByRole('option', { name: /Rio/ })).not.toBeInTheDocument()
    expect(screen.getByText(/También tienes a Rio \(ave\)/)).toBeInTheDocument()
  })

  it('sin otras mascotas no muestra ese aviso', () => {
    dibujar({ mascotas: [luna, milo] })
    expect(screen.queryByText(/También tienes a/)).not.toBeInTheDocument()
  })

  it('no envía sin elegir hora', async () => {
    const { props } = dibujar()
    await userEvent.click(screen.getByRole('button', { name: 'Enviar solicitud' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Elige una hora disponible antes de enviar tu solicitud.')
    expect(props.onEnviar).not.toHaveBeenCalled()
  })

  it('envía la mascota elegida, la fecha y la hora, y actualiza el resumen', async () => {
    const { props } = dibujar()
    await userEvent.selectOptions(screen.getByLabelText('Mascota registrada'), 'm-milo')
    await userEvent.click(screen.getByRole('button', { name: '16:00' }))
    const resumen = screen.getByLabelText('Tu solicitud')
    expect(resumen).toHaveTextContent('Milo · Gato')
    expect(resumen).toHaveTextContent('16:00–16:30')
    await userEvent.click(screen.getByRole('button', { name: 'Enviar solicitud' }))
    expect(props.onEnviar).toHaveBeenCalledWith({ servicioId: servicio.id, mascotaId: 'm-milo', fecha, hora: '16:00' })
  })

  it('si el horario se ocupó muestra el aviso, limpia la hora y refresca las franjas', async () => {
    const onEnviar = enviarError('Otra reserva acaba de ocupar las 16:00. Elige una nueva franja antes de enviar tu solicitud.')
    const { props } = dibujar({ onEnviar })
    await userEvent.click(screen.getByRole('button', { name: '16:00' }))
    await userEvent.click(screen.getByRole('button', { name: 'Enviar solicitud' }))
    expect(await screen.findByText('Horario ya ocupado')).toBeInTheDocument()
    expect(props.onHorarioOcupado).toHaveBeenCalled()
    expect(screen.getByLabelText('Tu solicitud')).toHaveTextContent('Sin elegir')
    expect(screen.getByRole('button', { name: 'Enviar solicitud' })).toBeEnabled()
  })

  it('cualquier otro error se muestra sin título y conserva la hora', async () => {
    const onEnviar = enviarError('Este servicio ya no está disponible.')
    const { props } = dibujar({ onEnviar })
    await userEvent.click(screen.getByRole('button', { name: '16:00' }))
    await userEvent.click(screen.getByRole('button', { name: 'Enviar solicitud' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Este servicio ya no está disponible.')
    expect(screen.queryByText('Horario ya ocupado')).not.toBeInTheDocument()
    expect(props.onHorarioOcupado).not.toHaveBeenCalled()
    expect(screen.getByRole('button', { name: '16:00' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('al cambiar de día avisa, limpia la hora elegida y borra el error', async () => {
    const onCambiarFecha = vi.fn<(fecha: string) => void>()
    dibujar({ onCambiarFecha })
    await userEvent.click(screen.getByRole('button', { name: 'Enviar solicitud' }))
    expect(screen.getByRole('alert')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: '16:00' }))
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    const dias = screen.getAllByRole('button').filter((b) => /^(Lunes|Martes|Miércoles|Jueves|Viernes) \d+ de/.test(b.getAttribute('aria-label') ?? '') && !(b as HTMLButtonElement).disabled)
    await userEvent.click(dias[dias.length - 1])
    expect(onCambiarFecha).toHaveBeenCalled()
    expect(screen.getByLabelText('Tu solicitud')).toHaveTextContent('Sin elegir')
  })

  it('si la mascota elegida deja de estar disponible pide elegir otra', async () => {
    const onEnviar = enviarOk()
    const propsBase = { proveedor, servicio, fecha, franjas, cargandoFranjas: false, onCambiarFecha: vi.fn<(fecha: string) => void>(), onEnviar, onHorarioOcupado: vi.fn<() => void>() }
    const { rerender } = renderConRouter(<FormularioReserva {...propsBase} mascotas={[luna]} />)
    rerender(<MemoryRouter><FormularioReserva {...propsBase} mascotas={[toby]} /></MemoryRouter>)
    await userEvent.click(screen.getByRole('button', { name: '16:00' }))
    await userEvent.click(screen.getByRole('button', { name: 'Enviar solicitud' }))
    expect(screen.getByRole('alert')).toHaveTextContent('Selecciona una de tus mascotas.')
    expect(onEnviar).not.toHaveBeenCalled()
  })

  it('el botón cancelar vuelve a la ficha del proveedor', () => {
    dibujar()
    expect(screen.getByRole('link', { name: 'Cancelar' })).toHaveAttribute('href', `/servicios/${proveedor.id}`)
  })
})
