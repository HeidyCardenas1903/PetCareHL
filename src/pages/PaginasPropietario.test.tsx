import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { repositorio } from '../services/repositorio'
import * as reservas from '../services/reservaService'
import { diaLaborableFuturo, iniciarSesionDemo, renderApp } from '../test/utilidades'
import { formatearFechaLarga } from '../utils/fechas'

describe('PerfilPropietarioPage', () => {
  it('muestra los datos y las mascotas, y permite cerrar sesión', async () => {
    iniciarSesionDemo('u-ana')
    renderApp('/propietario/perfil')
    expect(screen.getByText('ana.garcia@correo.es')).toBeInTheDocument()
    expect(await screen.findByText(/Luna Perro \/ Milo Gato/)).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Cerrar sesión' }))
    expect(await screen.findByRole('heading', { name: /El punto de encuentro/ })).toBeInTheDocument()
  })

  it('sin mascotas lo indica', async () => {
    iniciarSesionDemo('u-ana')
    repositorio.guardarMascotas([])
    renderApp('/propietario/perfil')
    expect(await screen.findByText('Aún no has registrado mascotas.')).toBeInTheDocument()
  })
})

describe('CuentaPage (propietario)', () => {
  it('muestra la cuenta y los accesos del propietario', () => {
    iniciarSesionDemo('u-ana')
    renderApp('/propietario/cuenta')
    expect(screen.getByRole('heading', { name: 'Mi cuenta' })).toBeInTheDocument()
    expect(within(screen.getByRole('main')).getByText('Propietario')).toBeInTheDocument()
    expect(within(screen.getByRole('main')).getByRole('link', { name: 'Mis solicitudes' })).toHaveAttribute('href', '/propietario/solicitudes')
    expect(screen.getByRole('link', { name: 'Ver mis mascotas' })).toBeInTheDocument()
    expect(within(screen.getByRole('main')).getByRole('link', { name: 'Buscar servicios' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Mi agenda' })).not.toBeInTheDocument()
  })

  it('cierra la sesión', async () => {
    iniciarSesionDemo('u-ana')
    renderApp('/propietario/cuenta')
    await userEvent.click(screen.getByRole('button', { name: 'Cerrar sesión' }))
    expect(await screen.findByRole('heading', { name: /El punto de encuentro/ })).toBeInTheDocument()
    expect(localStorage.getItem('petcare:sesion')).toBeNull()
  })
})

describe('MisMascotasPage: casos adicionales', () => {
  it('sin mascotas muestra el estado vacío y el formulario se puede abrir y cancelar', async () => {
    iniciarSesionDemo('u-ana')
    repositorio.guardarMascotas([])
    renderApp('/propietario/mascotas')
    expect(await screen.findByRole('heading', { name: 'Aún no tienes mascotas' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Registrar mascota' }))
    expect(screen.getByRole('heading', { name: 'Registrar una mascota' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }))
    expect(screen.queryByRole('heading', { name: 'Registrar una mascota' })).not.toBeInTheDocument()
  })

  it('al editar abre el formulario con los datos y se puede cancelar', async () => {
    iniciarSesionDemo('u-ana')
    renderApp('/propietario/mascotas')
    await userEvent.click(await screen.findByRole('button', { name: 'Editar a Milo' }))
    expect(screen.getByRole('heading', { name: 'Editar a Milo' })).toBeInTheDocument()
    expect(screen.getByLabelText('Nombre')).toHaveValue('Milo')
    await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }))
    expect(screen.queryByRole('heading', { name: 'Editar a Milo' })).not.toBeInTheDocument()
  })

  it('si se cancela la confirmación no se elimina la mascota', async () => {
    iniciarSesionDemo('u-ana')
    vi.spyOn(window, 'confirm').mockReturnValue(false)
    renderApp('/propietario/mascotas')
    await userEvent.click(await screen.findByRole('button', { name: 'Eliminar a Milo' }))
    expect(screen.getByText('Milo')).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('al abrir "Registrar mascota" se borra el aviso de error anterior', async () => {
    iniciarSesionDemo('u-ana')
    vi.spyOn(window, 'confirm').mockReturnValue(true)
    renderApp('/propietario/mascotas')
    await userEvent.click(await screen.findByRole('button', { name: 'Eliminar a Luna' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('reservas activas')
    await userEvent.click(screen.getByRole('button', { name: 'Registrar mascota' }))
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('muestra el error si falla la carga', async () => {
    iniciarSesionDemo('u-ana')
    vi.spyOn(repositorio, 'mascotas').mockImplementation(() => {
      throw new Error('Fallo al leer mascotas')
    })
    renderApp('/propietario/mascotas')
    expect(await screen.findByRole('alert')).toHaveTextContent('Fallo al leer mascotas')
  })
})

describe('MisSolicitudesPage', () => {
  it('sin solicitudes muestra el estado vacío con un enlace al catálogo', async () => {
    iniciarSesionDemo('u-ana')
    repositorio.guardarReservas([])
    renderApp('/propietario/solicitudes')
    expect(await screen.findByRole('heading', { name: 'Aún no tienes solicitudes' })).toBeInTheDocument()
    expect(screen.getAllByRole('link', { name: 'Buscar servicios' }).length).toBeGreaterThan(0)
  })

  it('muestra "cargando" primero y el aviso sobre las pendientes después', async () => {
    iniciarSesionDemo('u-ana')
    renderApp('/propietario/solicitudes')
    expect(screen.getByText('Cargando solicitudes…')).toBeInTheDocument()
    expect(await screen.findByText(/Una solicitud pendiente aún no es una reserva confirmada/)).toBeInTheDocument()
  })

  it('muestra el error si falla la carga', async () => {
    iniciarSesionDemo('u-ana')
    vi.spyOn(repositorio, 'reservas').mockImplementation(() => {
      throw new Error('Fallo al leer reservas')
    })
    renderApp('/propietario/solicitudes')
    expect(await screen.findByRole('alert')).toHaveTextContent('Fallo al leer reservas')
  })
})

describe('DetalleSolicitudPage', () => {
  it('muestra una solicitud confirmada propia', async () => {
    iniciarSesionDemo('u-ana')
    renderApp('/propietario/solicitudes/r-4')
    expect(await screen.findByText('Respuesta del proveedor.')).toBeInTheDocument()
    expect(screen.getByText('Confirmada')).toBeInTheDocument()
    expect(screen.getByText('Vacunación')).toBeInTheDocument()
    expect(within(screen.getByRole('main')).getByRole('link', { name: 'Mi cuenta' })).toHaveAttribute('href', '/propietario/cuenta')
  })

  it('una rechazada muestra el motivo y permite elegir otro horario', async () => {
    iniciarSesionDemo('u-ana')
    renderApp('/propietario/solicitudes/r-5')
    expect(await screen.findByText('Rechazada')).toBeInTheDocument()
    expect(screen.getByText(/cambio en la agenda/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Elegir otro horario' })).toBeInTheDocument()
  })

  it('no deja ver la solicitud de otra persona', async () => {
    iniciarSesionDemo('u-ana')
    renderApp('/propietario/solicitudes/r-2')
    expect(await screen.findByRole('heading', { name: 'No encontramos esa solicitud' })).toBeInTheDocument()
    expect(screen.queryByText('Toby')).not.toBeInTheDocument()
  })

  it('una solicitud inexistente muestra el mismo mensaje', async () => {
    iniciarSesionDemo('u-ana')
    renderApp('/propietario/solicitudes/nada')
    expect(await screen.findByRole('heading', { name: 'No encontramos esa solicitud' })).toBeInTheDocument()
    expect(within(screen.getByRole('main')).getByRole('link', { name: 'Mis solicitudes' })).toBeInTheDocument()
  })
})

describe('SolicitudEnviadaPage', () => {
  it('confirma el envío de la solicitud con su estado', async () => {
    iniciarSesionDemo('u-ana')
    renderApp('/propietario/solicitudes/r-1/enviada')
    expect(await screen.findByText('Solicitud enviada')).toBeInTheDocument()
    expect(screen.getByText('Pendiente')).toBeInTheDocument()
    expect(screen.getByText(/Luna · Perro/)).toBeInTheDocument()
    expect(within(screen.getByRole('main')).getByRole('link', { name: 'Mis solicitudes' })).toBeInTheDocument()
  })

  it('una solicitud inexistente lleva a Mis solicitudes', async () => {
    iniciarSesionDemo('u-ana')
    renderApp('/propietario/solicitudes/nada/enviada')
    expect(await screen.findByRole('heading', { name: 'No encontramos esa solicitud' })).toBeInTheDocument()
  })
})

describe('ReservarPage: casos adicionales', () => {
  it('un servicio inexistente muestra el aviso y vuelve al catálogo', async () => {
    iniciarSesionDemo('u-ana')
    renderApp('/servicios/p-olmo/reservar/no-existe')
    expect(await screen.findByRole('heading', { name: 'Este servicio ya no está disponible' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Volver al catálogo' })).toBeInTheDocument()
  })

  it('si ninguna mascota es de la especie del servicio lo explica', async () => {
    iniciarSesionDemo('u-pablo') // Toby es un perro; Nido Animal solo atiende roedores
    renderApp('/servicios/p-nido/reservar/s-bienestar')
    expect(await screen.findByText('Este servicio no atiende a tus mascotas')).toBeInTheDocument()
  })

  it('sin mascotas registradas invita a registrar una', async () => {
    iniciarSesionDemo('u-ana')
    repositorio.guardarMascotas([])
    renderApp('/servicios/p-olmo/reservar/s-consulta')
    expect(await screen.findByText('Aún no tienes mascotas registradas')).toBeInTheDocument()
  })

  it('si otra persona ocupa la franja antes de enviar, avisa y bloquea esa hora', async () => {
    iniciarSesionDemo('u-ana')
    renderApp('/servicios/p-olmo/reservar/s-consulta')
    const dia = formatearFechaLarga(diaLaborableFuturo(2))
    await screen.findByRole('heading', { name: 'Prepara su próxima visita' })
    if (!screen.queryByRole('button', { name: dia })) await userEvent.click(screen.getByRole('button', { name: 'Mes siguiente' }))
    await userEvent.click(screen.getByRole('button', { name: dia }))
    await userEvent.click(await screen.findByRole('button', { name: '15:00' }))

    // Mientras tanto, el proveedor confirma a otra persona a esa misma hora
    const otra = await reservas.crear('u-pablo', { servicioId: 's-consulta', mascotaId: 'm-toby', fecha: diaLaborableFuturo(2), hora: '15:00' })
    await reservas.confirmar(otra.id)

    await userEvent.click(screen.getByRole('button', { name: 'Enviar solicitud' }))
    expect(await screen.findByText('Horario ya ocupado')).toBeInTheDocument()
    expect(await screen.findByRole('button', { name: '15:00' })).toBeDisabled()
    expect(within(screen.getByLabelText('Tu solicitud')).getByText('Sin elegir')).toBeInTheDocument()
  })
})
