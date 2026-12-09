import { ESPECIES } from '../types/mascota'
import type { DatosMascota } from '../types/mascota'
import type { DatosProveedor } from '../types/proveedor'
import type { DatosServicio } from '../types/servicio'
import type { DatosRegistro } from '../types/usuario'
import { aMinutos } from './fechas'
import { obligatorio, soloErrores, validarContrasena, validarCorreo } from './validaciones'
import type { Errores } from './validaciones'

export type CamposRegistro = 'nombre' | 'correo' | 'contrasena' | 'nombreComercial' | 'responsable' | 'tipoAtencion'
export type CamposMascota = 'nombre' | 'especie' | 'edad'
export type CamposServicio = 'nombre' | 'precio' | 'especies' | 'dias' | 'horario' | 'duracion'
export type CamposProveedor = 'nombreComercial' | 'responsable' | 'dias' | 'horario' | 'especies'

export function validarRegistro(datos: DatosRegistro): Errores<CamposRegistro> {
  const errores: Errores<CamposRegistro> = {
    nombre: obligatorio(datos.nombre, 'Escribe tu nombre'),
    correo: validarCorreo(datos.correo),
    contrasena: validarContrasena(datos.contrasena),
  }
  if (datos.rol === 'proveedor') {
    errores.nombreComercial = obligatorio(datos.nombreComercial ?? '', 'Escribe el nombre comercial')
    errores.responsable = obligatorio(datos.responsable ?? '', 'Escribe la persona responsable')
    if (!datos.tipoAtencion) errores.tipoAtencion = 'Selecciona el tipo de atención'
  }
  return soloErrores(errores)
}

export function validarMascota(datos: DatosMascota): Errores<CamposMascota> {
  const errores: Errores<CamposMascota> = {
    nombre: obligatorio(datos.nombre, 'Escribe el nombre de tu mascota'),
  }
  if (!ESPECIES.includes(datos.especie)) errores.especie = 'Selecciona una especie'
  if (!Number.isInteger(datos.edad) || datos.edad < 0 || datos.edad > 40) {
    errores.edad = 'Indica una edad en años entre 0 y 40'
  }
  return soloErrores(errores)
}

function validarHorario(desde: string, hasta: string): string | undefined {
  if (!/^\d{2}:\d{2}$/.test(desde) || !/^\d{2}:\d{2}$/.test(hasta)) return 'Indica la hora de inicio y de fin'
  if (aMinutos(desde) >= aMinutos(hasta)) return 'La hora de fin debe ser posterior a la de inicio'
  return undefined
}

/**
 * Un borrador solo exige el nombre. Para publicar hacen falta precio, especies,
 * días y un horario coherente (así lo muestra el prototipo).
 */
export function validarServicio(datos: DatosServicio, publicar: boolean): Errores<CamposServicio> {
  const errores: Errores<CamposServicio> = {
    nombre: obligatorio(datos.nombre, 'Escribe el nombre del servicio'),
  }
  if (publicar) {
    if (datos.precio === null || !(datos.precio > 0)) errores.precio = 'El precio es obligatorio. Introduce un importe en EUR.'
    if (datos.especies.length === 0) errores.especies = 'Selecciona al menos una especie para este servicio.'
    if (datos.dias.length === 0) errores.dias = 'Selecciona al menos un día de atención.'
    errores.horario = validarHorario(datos.desde, datos.hasta)
    if (!(datos.duracion >= 10)) errores.duracion = 'La duración mínima es de 10 minutos.'
  }
  return soloErrores(errores)
}

export function validarProveedor(datos: DatosProveedor): Errores<CamposProveedor> {
  const errores: Errores<CamposProveedor> = {
    nombreComercial: obligatorio(datos.nombreComercial, 'Escribe el nombre comercial'),
    responsable: obligatorio(datos.responsable, 'Escribe la persona responsable'),
    horario: validarHorario(datos.desde, datos.hasta),
  }
  if (datos.dias.length === 0) errores.dias = 'Selecciona al menos un día de atención.'
  if (datos.especies.length === 0) errores.especies = 'Selecciona al menos una especie.'
  return soloErrores(errores)
}
