/** Secciones de la landing page: cada enlace de la barra pública baja a su bloque en la página de inicio. */
export const SECCIONES_LANDING = [
  { id: 'conoce', texto: 'Conoce PetCare' },
  { id: 'servicios', texto: 'Servicios' },
  { id: 'como-funciona', texto: 'Cómo funciona' },
  { id: 'proveedores', texto: 'Para proveedores' },
  { id: 'ayuda', texto: 'Ayuda' },
] as const

/** Iniciales para el avatar del menú: «Dra. Elena Martín» → «EM». */
export function iniciales(nombre: string): string {
  const palabras = nombre.split(/\s+/).filter((p) => p !== '' && !p.endsWith('.'))
  return palabras
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('')
}
