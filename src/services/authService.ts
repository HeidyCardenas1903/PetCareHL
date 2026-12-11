import { restablecerDatos } from './almacenamiento'
import type { DatosRegistro, Rol, TipoAtencion, Usuario } from '../types/usuario'
import type { Proveedor } from '../types/proveedor'
import { validarRegistro } from '../utils/validacionesDominio'
import { ErrorServicio, lanzarSiHayErrores } from './errores'
import { repositorio } from './repositorio'
import { CUENTA_DEMO } from '../data/usuariosIniciales'
import { crearCredencial, verificarContrasena } from '../utils/cifrado'

const normalizar = (correo: string) => correo.trim().toLowerCase()

const FOTO_POR_TIPO: Record<TipoAtencion, string> = {
  'Clínica veterinaria': '/img/proveedor-olmo.jpg',
  Peluquería: '/img/proveedor-mimo.jpg',
  Guardería: '/img/proveedor-patio.jpg',
}

/** Sesión actual leída de forma síncrona (para arrancar la app sin parpadeos). */
export function sesionActual(): Usuario | null {
  const id = repositorio.idSesion()
  return repositorio.usuarios().find((u) => u.id === id) ?? null
}

export async function registrar(datos: DatosRegistro): Promise<Usuario> {
  lanzarSiHayErrores(validarRegistro(datos))
  const usuarios = repositorio.usuarios()
  if (usuarios.some((u) => normalizar(u.correo) === normalizar(datos.correo))) {
    throw new ErrorServicio('CORREO_DUPLICADO', 'Este correo ya tiene cuenta. Corrígelo o inicia sesión.', {
      correo: 'Este correo ya tiene cuenta. Corrígelo o inicia sesión.',
    })
  }

  const usuario: Usuario = {
    id: crypto.randomUUID(),
    rol: datos.rol,
    nombre: datos.nombre.trim(),
    correo: datos.correo.trim(),
    credencial: await crearCredencial(datos.contrasena),
  }

  if (datos.rol === 'proveedor') {
    // validarRegistro garantiza que estos tres datos existen cuando el rol es proveedor
    const nombreComercial = (datos.nombreComercial as string).trim()
    const tipo = datos.tipoAtencion as TipoAtencion
    const proveedor: Proveedor = {
      id: crypto.randomUUID(),
      nombreComercial,
      responsable: (datos.responsable as string).trim(),
      correo: usuario.correo,
      tipoAtencion: tipo,
      resumen: `${tipo} en PetCare.`,
      descripcion: `${nombreComercial} es un proveedor de demostración en PetCare.`,
      dias: [1, 2, 3, 4, 5],
      desde: '09:00',
      hasta: '18:00',
      especies: ['perro', 'gato'],
      foto: FOTO_POR_TIPO[tipo],
    }
    usuario.proveedorId = proveedor.id
    repositorio.guardarProveedores([...repositorio.proveedores(), proveedor])
  }

  repositorio.guardarUsuarios([...usuarios, usuario])
  repositorio.guardarIdSesion(usuario.id)
  return usuario
}

export async function iniciarSesion(correo: string, contrasena: string, rol: Rol): Promise<Usuario> {
  const usuario = repositorio.usuarios().find((u) => normalizar(u.correo) === normalizar(correo))
  if (!usuario || !(await verificarContrasena(contrasena, usuario.credencial))) {
    throw new ErrorServicio('CREDENCIALES', 'El correo o la contraseña no son correctos.')
  }
  if (usuario.rol !== rol) {
    const cuenta = usuario.rol === 'propietario' ? 'de propietario' : 'profesional'
    throw new ErrorServicio('ROL_INCORRECTO', `Esta cuenta es ${cuenta}. Cambia el tipo de acceso.`)
  }
  repositorio.guardarIdSesion(usuario.id)
  return usuario
}

/** Acceso de demostración: entra con la cuenta de ejemplo de cada perfil, sin contraseña. */
export async function iniciarDemostracion(rol: Rol): Promise<Usuario> {
  const usuario = repositorio.usuarios().find((u) => u.id === CUENTA_DEMO[rol])
  if (!usuario) throw new ErrorServicio('SIN_CUENTA', 'La cuenta de demostración no está disponible. Restablece los datos de demostración.')
  repositorio.guardarIdSesion(usuario.id)
  return usuario
}

export async function cerrarSesion(): Promise<void> {
  repositorio.guardarIdSesion(null)
}

/** Simulado: comprueba que la cuenta exista, pero no envía ningún correo. */
export async function recuperarContrasena(correo: string): Promise<void> {
  if (!repositorio.usuarios().some((u) => normalizar(u.correo) === normalizar(correo))) {
    throw new ErrorServicio('SIN_CUENTA', 'No encontramos una cuenta con ese correo.')
  }
}

/** Correos de demostración que se ofrecen en la pantalla de recuperación. */
export async function cuentasDemostracion(): Promise<Usuario[]> {
  return repositorio.usuarios().slice(0, 2)
}

/** Borra todo lo guardado y vuelve a los datos de demostración. */
export async function restablecerDemostracion(): Promise<void> {
  restablecerDatos()
}
