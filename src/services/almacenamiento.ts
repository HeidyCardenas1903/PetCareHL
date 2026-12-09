/** Claves con las que se guardan los datos en el navegador. */
export const CLAVES = {
  usuarios: 'petcare:usuarios',
  mascotas: 'petcare:mascotas',
  proveedores: 'petcare:proveedores',
  servicios: 'petcare:servicios',
  reservas: 'petcare:reservas',
  sesion: 'petcare:sesion',
} as const

/**
 * Lee una colección guardada. Si no hay nada, el dato está dañado o no tiene la forma
 * esperada, devuelve los datos por defecto (igual que en el repositorio de ejemplo).
 */
export function leerColeccion<T>(clave: string, porDefecto: T[], esValido: (x: unknown) => x is T): T[] {
  try {
    const texto = localStorage.getItem(clave)
    if (texto === null) return porDefecto
    const datos: unknown = JSON.parse(texto)
    return Array.isArray(datos) && datos.every(esValido) ? datos : porDefecto
  } catch {
    return porDefecto // modo privado, almacenamiento bloqueado o JSON dañado
  }
}

/** Guarda una colección. Si el navegador no lo permite, la app sigue funcionando sin guardar. */
export function guardarColeccion<T>(clave: string, datos: T[]): void {
  try {
    localStorage.setItem(clave, JSON.stringify(datos))
  } catch {
    // sin espacio o almacenamiento bloqueado: no se interrumpe la app
  }
}

export function leerTexto(clave: string): string | null {
  try {
    return localStorage.getItem(clave)
  } catch {
    return null
  }
}

export function guardarTexto(clave: string, valor: string | null): void {
  try {
    if (valor === null) localStorage.removeItem(clave)
    else localStorage.setItem(clave, valor)
  } catch {
    // ignorado a propósito
  }
}

/** Borra todos los datos de PetCare para volver a los datos de demostración. */
export function restablecerDatos(): void {
  for (const clave of Object.values(CLAVES)) guardarTexto(clave, null)
}
