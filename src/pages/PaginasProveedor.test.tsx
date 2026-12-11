import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { repositorio } from '../services/repositorio'
import * as reservas from '../services/reservaService'
import { diaLaborableFuturo, iniciarSesionDemo, renderApp } from '../test/utilidades'

const principal = () => within(screen.getByRole('main'))

describe('AgendaPage: casos adicionales', () => {
  it('muestra "cargando" y luego el resumen con las pestañas', async () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/agenda')
    expect(screen.getByText('Cargando agenda…')).toBeInTheDocument()
    expect(await screen.findByText('3 solicitudes pendientes')).toBeInTheDocument()
    expect(principal().getByRole('link', { name: 'Solicitudes 3' })).toHaveAttribute('aria-current', 'page')
    expect(principal().getByRole('link', { name: 'Agenda confirmada' })).toBeInTheDocument()
  })

  it('usa el singular con una sola solicitud pendiente', async () => {
    iniciarSesionDemo('u-olmo')
    repositorio.guardarReservas(repositorio.reservas().filter((r) => r.id === 'r-1' || r.estado !== 'pendiente'))
    renderApp('/proveedor/agenda')
    expect(await screen.findByText('1 solicitud pendiente')).toBeInTheDocument()
  })

  it('sin solicitudes pendientes muestra el estado vacío', async () => {
    iniciarSesionDemo('u-olmo')
    repositorio.guardarReservas([])
    renderApp('/proveedor/agenda')
    expect(await screen.findByRole('heading', { name: 'Sin solicitudes pendientes' })).toBeInTheDocument()
    expect(screen.getByText(/Las nuevas reservas aparecerán aquí/)).toBeInTheDocument()
  })

  it('muestra el error si falla la carga', async () => {
    iniciarSesionDemo('u-olmo')
    vi.spyOn(repositorio, 'reservas').mockImplementation(() => {
      throw new Error('Fallo al leer la agenda')
    })
    renderApp('/proveedor/agenda')
    expect(await screen.findByRole('alert')).toHaveTextContent('Fallo al leer la agenda')
  })

  it('no confirma dos solicitudes que chocan en el mismo horario', async () => {
    iniciarSesionDemo('u-olmo')
    // Pablo pide a la misma hora que Ana (r-1, 10:30) y esa se confirma primero
    await reservas.crear('u-pablo', { servicioId: 's-consulta', mascotaId: 'm-toby', fecha: diaLaborableFuturo(), hora: '10:30' })
    renderApp('/proveedor/agenda')
    await screen.findByText('4 solicitudes pendientes')
    await reservas.confirmar('r-1')
    const botones = screen.getAllByRole('button', { name: /^Confirmar Consulta veterinaria de Toby/ })
    await userEvent.click(botones[0])
    expect(await screen.findByRole('alert')).toHaveTextContent('Ese horario ya está ocupado por otra reserva confirmada.')
  })

  it('se puede cerrar el diálogo de rechazo sin rechazar', async () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/agenda')
    await userEvent.click(await screen.findByRole('button', { name: /^Rechazar Vacunación de Toby/ }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Volver sin rechazar' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByText('3 solicitudes pendientes')).toBeInTheDocument()
  })

  it('si la solicitud ya fue respondida, el rechazo muestra el error en el diálogo', async () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/agenda')
    await userEvent.click(await screen.findByRole('button', { name: /^Rechazar Vacunación de Toby/ }))
    await reservas.confirmar('r-2') // otra pestaña la confirma mientras tanto
    const modal = screen.getByRole('dialog')
    await userEvent.selectOptions(within(modal).getByLabelText('Motivo de rechazo *'), 'Otro motivo')
    await userEvent.click(within(modal).getByRole('button', { name: 'Enviar rechazo' }))
    expect(await within(modal).findByText('Esta solicitud ya fue respondida.')).toBeInTheDocument()
  })
})

describe('AgendaSemanaPage', () => {
  it('muestra la semana actual con las solicitudes y navega entre semanas', async () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/agenda/semana')
    expect(screen.getByText('Cargando…')).toBeInTheDocument()
    expect(await screen.findAllByRole('region')).toHaveLength(7)
    const anterior = screen.getByRole('button', { name: 'Semana anterior' })
    expect(anterior).toBeDisabled()
    await userEvent.click(screen.getByRole('button', { name: 'Semana siguiente' }))
    expect(screen.getByRole('button', { name: 'Semana anterior' })).toBeEnabled()
    await userEvent.click(screen.getByRole('button', { name: 'Semana anterior' }))
    expect(screen.getByRole('button', { name: 'Semana anterior' })).toBeDisabled()
  })

  it('lista las reservas pendientes del día dentro de su semana', async () => {
    vi.useFakeTimers({ toFake: ['Date'] })
    vi.setSystemTime(new Date('2026-11-18T09:00:00')) // miércoles: las solicitudes de demostración quedan el jueves 19
    try {
      iniciarSesionDemo('u-olmo')
      renderApp('/proveedor/agenda/semana')
      const jueves = await screen.findByRole('region', { name: 'Jueves 19 de noviembre' })
      expect(within(jueves).getByText(/10:30–11:00 · Luna · Consulta veterinaria · Pendiente/)).toBeInTheDocument()
      expect(within(jueves).getByText(/11:00–11:30 · Toby · Vacunación · Pendiente/)).toBeInTheDocument()
      expect(within(jueves).getByText(/11:30–12:00 · Nala · Consulta veterinaria · Pendiente/)).toBeInTheDocument()
      const viernes = screen.getByRole('region', { name: 'Viernes 20 de noviembre' })
      expect(within(viernes).getByText(/10:00–10:30 · Milo · Vacunación · Confirmada/)).toBeInTheDocument()
    } finally {
      vi.useRealTimers()
    }
  })

  it('ofrece volver a revisar solicitudes y a la agenda confirmada', async () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/agenda/semana')
    await screen.findAllByRole('region')
    expect(screen.getByRole('link', { name: 'Revisar solicitudes' })).toHaveAttribute('href', '/proveedor/agenda')
    expect(screen.getByRole('link', { name: 'Agenda confirmada' })).toHaveAttribute('href', '/proveedor/agenda/confirmadas')
  })

  it('muestra el error si falla la carga', async () => {
    iniciarSesionDemo('u-olmo')
    vi.spyOn(repositorio, 'reservas').mockImplementation(() => {
      throw new Error('Fallo al leer la semana')
    })
    renderApp('/proveedor/agenda/semana')
    expect(await screen.findByRole('alert')).toHaveTextContent('Fallo al leer la semana')
  })
})

describe('AgendaConfirmadaPage', () => {
  it('lista las reservas confirmadas sin botones de respuesta', async () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/agenda/confirmadas')
    expect(screen.getByText('Cargando…')).toBeInTheDocument()
    expect(await screen.findByText('Vacunación')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /Confirmar|Rechazar/ })).not.toBeInTheDocument()
  })

  it('sin confirmadas muestra el estado vacío', async () => {
    iniciarSesionDemo('u-olmo')
    repositorio.guardarReservas(repositorio.reservas().filter((r) => r.estado !== 'confirmada'))
    renderApp('/proveedor/agenda/confirmadas')
    expect(await screen.findByRole('heading', { name: 'Aún no hay reservas confirmadas' })).toBeInTheDocument()
  })

  it('los enlaces apuntan al detalle y a la agenda', async () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/agenda/confirmadas')
    await screen.findByText('Vacunación')
    expect(screen.getByRole('link', { name: 'Solicitudes pendientes' })).toHaveAttribute('href', '/proveedor/agenda')
    await userEvent.click(screen.getByRole('link', { name: /Ver detalle de Vacunación de Milo/ }))
    expect(await screen.findByRole('heading', { name: 'Detalle de la reserva' })).toBeInTheDocument()
  })
})

describe('DetalleReservaProveedorPage', () => {
  it('muestra el detalle de una reserva propia', async () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/reservas/r-4')
    expect(await screen.findByRole('heading', { name: 'Detalle de la reserva' })).toBeInTheDocument()
    expect(screen.getByText('Confirmada')).toBeInTheDocument()
    expect(screen.getByText(/Milo · Gato · Ana García/)).toBeInTheDocument()
  })

  it('una pendiente se muestra sin botones de respuesta (se responde desde la agenda)', async () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/reservas/r-1')
    expect(await screen.findByText('Pendiente')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /^(Confirmar|Rechazar)/ })).not.toBeInTheDocument()
  })

  it('no muestra reservas de otro proveedor', async () => {
    iniciarSesionDemo('u-mimo')
    renderApp('/proveedor/reservas/r-4')
    expect(await screen.findByRole('heading', { name: 'No encontramos esa reserva' })).toBeInTheDocument()
    expect(screen.queryByText('Milo')).not.toBeInTheDocument()
  })

  it('una reserva inexistente muestra el mismo mensaje y vuelve a la agenda', async () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/reservas/nada')
    expect(await screen.findByRole('heading', { name: 'No encontramos esa reserva' })).toBeInTheDocument()
    expect(principal().getByRole('link', { name: 'Mi agenda' })).toHaveAttribute('href', '/proveedor/agenda')
  })
})

describe('CuentaPage (proveedor)', () => {
  it('muestra la cuenta profesional y sus accesos', () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/cuenta')
    expect(screen.getByRole('heading', { name: 'Mi cuenta profesional' })).toBeInTheDocument()
    expect(within(screen.getByRole('main')).getByText('Proveedor')).toBeInTheDocument()
    expect(screen.getByText('agenda@olmo.es')).toBeInTheDocument()
    expect(principal().getByRole('link', { name: 'Mi agenda' })).toBeInTheDocument()
    expect(principal().getByRole('link', { name: 'Mi catálogo' })).toBeInTheDocument()
    expect(principal().queryByRole('link', { name: 'Mis solicitudes' })).not.toBeInTheDocument()
  })

  it('cierra la sesión', async () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/cuenta')
    await userEvent.click(screen.getByRole('button', { name: 'Cerrar sesión' }))
    expect(await screen.findByRole('heading', { name: /El punto de encuentro/ })).toBeInTheDocument()
  })
})

describe('CatalogoProveedorPage', () => {
  it('lista los servicios del proveedor con los accesos de gestión', async () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/catalogo')
    expect(screen.getByText('Cargando…')).toBeInTheDocument()
    expect(await screen.findByText(/Consulta veterinaria/)).toBeInTheDocument()
    expect(principal().getByRole('link', { name: 'Ver catálogo público' })).toHaveAttribute('href', '/servicios/p-olmo')
  })

  it('sin servicios muestra el estado vacío', async () => {
    iniciarSesionDemo('u-patio')
    renderApp('/proveedor/catalogo')
    expect(await screen.findByRole('heading', { name: 'Aún no tienes servicios' })).toBeInTheDocument()
  })

  it('muestra el error si falla la carga', async () => {
    iniciarSesionDemo('u-olmo')
    vi.spyOn(repositorio, 'servicios').mockImplementation(() => {
      throw new Error('Fallo al leer el catálogo')
    })
    renderApp('/proveedor/catalogo')
    expect(await screen.findByRole('alert')).toHaveTextContent('Fallo al leer el catálogo')
  })

  it('publica un borrador completo y avisa', async () => {
    iniciarSesionDemo('u-olmo')
    const { servicios } = repositorio.servicios().reduce((acc, s) => ({ servicios: [...acc.servicios, s] }), { servicios: [] as ReturnType<typeof repositorio.servicios> })
    repositorio.guardarServicios([...servicios, { ...servicios[0], id: 's-borrador', nombre: 'Chequeo senior', estado: 'borrador' }])
    renderApp('/proveedor/catalogo')
    await userEvent.click(await screen.findByRole('button', { name: 'Publicar Chequeo senior' }))
    expect(await screen.findByText('«Chequeo senior» ya está visible en el catálogo.')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Publicar Chequeo senior' })).not.toBeInTheDocument()
  })

  it('no publica un borrador incompleto y muestra el motivo', async () => {
    iniciarSesionDemo('u-olmo')
    const todos = repositorio.servicios()
    repositorio.guardarServicios([...todos, { ...todos[0], id: 's-incompleto', nombre: 'Sin precio', precio: null, estado: 'borrador' }])
    renderApp('/proveedor/catalogo')
    await userEvent.click(await screen.findByRole('button', { name: 'Publicar Sin precio' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('El precio es obligatorio')
  })

  it('elimina un servicio sin reservas tras confirmar y no hace nada si se cancela', async () => {
    iniciarSesionDemo('u-olmo')
    const todos = repositorio.servicios()
    repositorio.guardarServicios([...todos, { ...todos[0], id: 's-libre', nombre: 'Servicio libre', estado: 'borrador' }])
    const confirmar = vi.spyOn(window, 'confirm').mockReturnValue(false)
    renderApp('/proveedor/catalogo')
    await userEvent.click(await screen.findByRole('button', { name: 'Eliminar Servicio libre' }))
    expect(screen.getByText(/Servicio libre/)).toBeInTheDocument()
    confirmar.mockReturnValue(true)
    await userEvent.click(screen.getByRole('button', { name: 'Eliminar Servicio libre' }))
    expect(await screen.findByText('«Servicio libre» se eliminó.')).toBeInTheDocument()
  })

  it('no elimina un servicio con reservas activas', async () => {
    iniciarSesionDemo('u-olmo')
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    renderApp('/proveedor/catalogo')
    await userEvent.click(await screen.findByRole('button', { name: 'Eliminar Consulta veterinaria' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('reservas activas')
  })

  it('editar lleva al formulario del servicio', async () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/catalogo')
    await userEvent.click(await screen.findByRole('button', { name: 'Editar Vacunación' }))
    expect(await screen.findByRole('heading', { name: 'Edita tu servicio' })).toBeInTheDocument()
    expect(screen.getByLabelText('Nombre del servicio')).toHaveValue('Vacunación')
  })
})

describe('PerfilProveedorPage', () => {
  it('muestra los datos públicos y los accesos', async () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/perfil')
    expect(screen.getByText('Cargando…')).toBeInTheDocument()
    expect(await screen.findByText('Datos públicos de Clínica Olmo.')).toBeInTheDocument()
    expect(screen.getByText(/Responsable: Dra. Elena Martín · agenda@olmo.es/)).toBeInTheDocument()
    expect(screen.getByText(/Lunes a viernes 09:00–18:00/)).toBeInTheDocument()
    expect(principal().getByRole('link', { name: 'Mi cuenta' })).toHaveAttribute('href', '/proveedor/cuenta')
  })

  it('permite cancelar la edición sin guardar', async () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/perfil')
    await userEvent.click(await screen.findByRole('button', { name: 'Editar perfil' }))
    expect(screen.getByRole('heading', { name: 'Editar perfil profesional' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }))
    expect(screen.queryByRole('heading', { name: 'Editar perfil profesional' })).not.toBeInTheDocument()
    expect(screen.queryByText('Perfil actualizado')).not.toBeInTheDocument()
  })

  it('con datos inválidos se queda en el formulario con los errores', async () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/perfil')
    await userEvent.click(await screen.findByRole('button', { name: 'Editar perfil' }))
    await userEvent.clear(screen.getByLabelText('Nombre comercial'))
    await userEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }))
    expect(screen.getByText('Escribe el nombre comercial')).toBeInTheDocument()
    expect(screen.queryByText('Perfil actualizado')).not.toBeInTheDocument()
  })

  it('el aviso de "Perfil actualizado" desaparece al volver a editar', async () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/perfil')
    await userEvent.click(await screen.findByRole('button', { name: 'Editar perfil' }))
    await userEvent.click(screen.getByRole('button', { name: 'Guardar cambios' }))
    expect(await screen.findByText('Perfil actualizado')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Editar perfil' }))
    expect(screen.queryByText('Perfil actualizado')).not.toBeInTheDocument()
  })

  it('cierra la sesión', async () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/perfil')
    await userEvent.click(await screen.findByRole('button', { name: 'Cerrar sesión' }))
    expect(await screen.findByRole('heading', { name: /El punto de encuentro/ })).toBeInTheDocument()
  })

  it('si el perfil profesional no existe lo indica', async () => {
    iniciarSesionDemo('u-olmo')
    repositorio.guardarProveedores(repositorio.proveedores().filter((p) => p.id !== 'p-olmo'))
    renderApp('/proveedor/perfil')
    expect(await screen.findByRole('heading', { name: 'No encontramos tu perfil profesional' })).toBeInTheDocument()
  })
})

describe('ServicioFormPage', () => {
  it('un servicio publicado muestra la confirmación y enlaza a la ficha pública', async () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/catalogo/nuevo')
    await userEvent.type(await screen.findByLabelText('Nombre del servicio'), 'Ecografía')
    await userEvent.type(screen.getByLabelText('Precio por consulta *'), '60')
    await userEvent.click(screen.getByLabelText('Gatos'))
    await userEvent.click(screen.getByRole('button', { name: 'Publicar servicio' }))
    expect(await screen.findByText('Servicio publicado')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Ver ficha pública' })).toHaveAttribute('href', '/servicios/p-olmo')
    expect(screen.getByText(/60,00 € · Lunes a viernes/)).toBeInTheDocument()
  })

  it('un borrador permite continuar la edición y luego publicarlo', async () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/catalogo/nuevo')
    await userEvent.type(await screen.findByLabelText('Nombre del servicio'), 'Chequeo')
    await userEvent.click(screen.getByRole('button', { name: 'Guardar borrador' }))
    expect(await screen.findByText('Borrador guardado')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Continuar edición' }))
    expect(screen.getByRole('heading', { name: 'Edita tu servicio' })).toBeInTheDocument()
    expect(screen.getByLabelText('Nombre del servicio')).toHaveValue('Chequeo')
    await userEvent.type(screen.getByLabelText('Precio por consulta *'), '20')
    await userEvent.click(screen.getByLabelText('Perros'))
    await userEvent.click(screen.getByRole('button', { name: 'Publicar servicio' }))
    expect(await screen.findByText('Servicio publicado')).toBeInTheDocument()
    expect(repositorio.servicios().filter((s) => s.nombre === 'Chequeo')).toHaveLength(1)
  })

  it('al editar un servicio existente lo actualiza', async () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/catalogo/s-vacuna/editar')
    const nombre = await screen.findByLabelText('Nombre del servicio')
    expect(screen.getByRole('heading', { name: 'Edita tu servicio' })).toBeInTheDocument()
    await userEvent.clear(nombre)
    await userEvent.type(nombre, 'Vacunación anual')
    await userEvent.click(screen.getByRole('button', { name: 'Publicar servicio' }))
    expect(await screen.findByText('Servicio publicado')).toBeInTheDocument()
    expect(repositorio.servicios().find((s) => s.id === 's-vacuna')?.nombre).toBe('Vacunación anual')
  })

  it('un servicio inexistente muestra el aviso y vuelve al catálogo', async () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/catalogo/nada/editar')
    expect(await screen.findByRole('heading', { name: 'No encontramos ese servicio' })).toBeInTheDocument()
    expect(principal().getByRole('link', { name: 'Mi catálogo' })).toBeInTheDocument()
  })

  it('cancelar vuelve al catálogo sin guardar', async () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/catalogo/nuevo')
    await userEvent.type(await screen.findByLabelText('Nombre del servicio'), 'No guardar')
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }))
    expect(await screen.findByRole('heading', { name: 'Mi catálogo' })).toBeInTheDocument()
    expect(repositorio.servicios().some((s) => s.nombre === 'No guardar')).toBe(false)
  })

  it('muestra el error del servicio cuando el borrador sin nombre no se puede guardar', async () => {
    iniciarSesionDemo('u-olmo')
    renderApp('/proveedor/catalogo/nuevo')
    await userEvent.click(await screen.findByRole('button', { name: 'Guardar borrador' }))
    expect(await screen.findByText('Escribe el nombre del servicio')).toBeInTheDocument()
  })
})
