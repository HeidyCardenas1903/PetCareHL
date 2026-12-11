import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import type { ReactElement } from 'react'
import App from '../App'
import { SesionProvider } from '../hooks/SesionProvider'
import { CLAVES } from '../services/almacenamiento'
import { usuariosIniciales } from '../data/usuariosIniciales'
import { crearCredencial } from '../utils/cifrado'
import { siguienteDiaHabil, sumarDias, hoyISO } from '../utils/fechas'

/** Deja iniciada la sesión de una cuenta de demostración antes de dibujar la app. */
export function iniciarSesionDemo(idUsuario: string) {
  localStorage.setItem(CLAVES.sesion, idUsuario)
}

/** Dibuja un componente suelto dentro de un router (para los que usan <Link>). */
export function renderConRouter(ui: ReactElement, ruta = '/') {
  return render(<MemoryRouter initialEntries={[ruta]}>{ui}</MemoryRouter>)
}

/** Dibuja toda la aplicación en una ruta concreta. */
export function renderApp(ruta = '/') {
  return render(
    <MemoryRouter initialEntries={[ruta]}>
      <SesionProvider>
        <App />
      </SesionProvider>
    </MemoryRouter>,
  )
}

/** Primer día laborable a partir de mañana: coincide con la fecha de las solicitudes de demostración. */
export function diaLaborableFuturo(desplazamiento = 0): string {
  let dia = siguienteDiaHabil(sumarDias(hoyISO(), 1))
  for (let i = 0; i < desplazamiento; i++) dia = siguienteDiaHabil(sumarDias(dia, 1))
  return dia
}

/** Contraseña de uso exclusivo en las pruebas (las cuentas de demostración no tienen contraseña). */
export const CLAVE_PRUEBA = 'clave-solo-pruebas'

/** Asigna CLAVE_PRUEBA a todas las cuentas de demostración para probar el login con formulario. */
export async function darContrasenaACuentasDemo() {
  const usuarios = await Promise.all(usuariosIniciales.map(async (u) => ({ ...u, credencial: await crearCredencial(CLAVE_PRUEBA) })))
  localStorage.setItem(CLAVES.usuarios, JSON.stringify(usuarios))
}
