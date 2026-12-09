export type CodigoError =
  | 'VALIDACION'
  | 'CORREO_DUPLICADO'
  | 'CREDENCIALES'
  | 'ROL_INCORRECTO'
  | 'SIN_CUENTA'
  | 'NO_ENCONTRADO'
  | 'HORARIO_OCUPADO'
  | 'HORARIO_NO_VALIDO'
  | 'ESPECIE_NO_ADMITIDA'
  | 'MOTIVO_OBLIGATORIO'
  | 'ESTADO_NO_VALIDO'
  | 'CON_RESERVAS'

/** Error de negocio: lleva un código estable (para los hooks y las pruebas) y un mensaje para el usuario. */
export class ErrorServicio extends Error {
  codigo: CodigoError
  /** Mensajes por campo cuando el error es de validación */
  campos: Record<string, string>

  constructor(codigo: CodigoError, mensaje: string, campos: Record<string, string> = {}) {
    super(mensaje)
    this.name = 'ErrorServicio'
    this.codigo = codigo
    this.campos = campos
  }
}

/** Lanza un error de validación si hay algún campo con problema. */
export function lanzarSiHayErrores(errores: Record<string, string | undefined>): void {
  const campos: Record<string, string> = {}
  for (const [clave, mensaje] of Object.entries(errores)) if (mensaje) campos[clave] = mensaje
  const primero = Object.values(campos)[0]
  if (primero) throw new ErrorServicio('VALIDACION', primero, campos)
}
