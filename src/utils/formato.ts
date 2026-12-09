/** 35 → '35,00 €' */
export function formatearPrecio(valor: number | null): string {
  if (valor === null) return 'Sin precio'
  return `${valor.toFixed(2).replace('.', ',')} €`
}

/** Convierte lo escrito en el campo de precio ('35', '35,5') en número; null si no es válido. */
export function leerPrecio(texto: string): number | null {
  const limpio = texto.replace(/[€\s]/g, '').replace(',', '.')
  if (limpio === '') return null
  const n = Number(limpio)
  return Number.isFinite(n) && n > 0 ? Math.round(n * 100) / 100 : null
}

/** Iniciales para el avatar de las tarjetas: 'Clínica Olmo' → 'CO' */
export function iniciales(nombre: string): string {
  return nombre
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p.charAt(0).toUpperCase())
    .join('')
}
