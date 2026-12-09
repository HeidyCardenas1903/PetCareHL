const MESES_CORTOS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic']
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado']
export const DIAS_CORTOS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']
export const CABECERA_CALENDARIO = ['L', 'M', 'X', 'J', 'V', 'S', 'D']

const dos = (n: number) => String(n).padStart(2, '0')

/** Convierte un Date en 'AAAA-MM-DD' usando la hora local. */
export function aISO(fecha: Date): string {
  return `${fecha.getFullYear()}-${dos(fecha.getMonth() + 1)}-${dos(fecha.getDate())}`
}

/** Convierte 'AAAA-MM-DD' en un Date a las 12:00 locales (evita saltos por zona horaria). */
export function deISO(iso: string): Date {
  const [a, m, d] = iso.split('-').map(Number)
  return new Date(a, m - 1, d, 12)
}

export function hoyISO(): string {
  return aISO(new Date())
}

/** Día de la semana de 1 (lunes) a 7 (domingo). */
export function diaSemana(iso: string): number {
  const d = deISO(iso).getDay()
  return d === 0 ? 7 : d
}

/** '2026-11-18' → '18 nov 2026' */
export function formatearFecha(iso: string): string {
  const f = deISO(iso)
  return `${f.getDate()} ${MESES_CORTOS[f.getMonth()]} ${f.getFullYear()}`
}

/** '2026-11-18' → 'Miércoles 18 de noviembre' */
export function formatearFechaLarga(iso: string): string {
  const f = deISO(iso)
  const dia = DIAS[f.getDay()]
  return `${dia.charAt(0).toUpperCase()}${dia.slice(1)} ${f.getDate()} de ${MESES[f.getMonth()]}`
}

export function nombreMes(anio: number, mes: number): string {
  const m = MESES[mes]
  return `${m.charAt(0).toUpperCase()}${m.slice(1)} ${anio}`
}

/** Suma días a una fecha ISO. */
export function sumarDias(iso: string, dias: number): string {
  const f = deISO(iso)
  f.setDate(f.getDate() + dias)
  return aISO(f)
}

/** Primer día laborable (lunes a viernes) posterior o igual a la fecha dada. */
export function siguienteDiaHabil(iso: string): string {
  let actual = iso
  while (diaSemana(actual) > 5) actual = sumarDias(actual, 1)
  return actual
}

/** Celdas del mes para el calendario: null = hueco antes del día 1. Semana empieza en lunes. */
export function celdasDelMes(anio: number, mes: number): (string | null)[] {
  const primero = new Date(anio, mes, 1, 12)
  const huecos = (primero.getDay() + 6) % 7
  const total = new Date(anio, mes + 1, 0).getDate()
  const celdas: (string | null)[] = Array(huecos).fill(null)
  for (let d = 1; d <= total; d++) celdas.push(aISO(new Date(anio, mes, d, 12)))
  return celdas
}

/** 'HH:MM' → minutos desde las 00:00 */
export function aMinutos(hora: string): number {
  const [h, m] = hora.split(':').map(Number)
  return h * 60 + m
}

/** minutos → 'HH:MM' */
export function deMinutos(min: number): string {
  return `${dos(Math.floor(min / 60))}:${dos(min % 60)}`
}

/** '10:30', 30 → '10:30–11:00' */
export function rangoHorario(hora: string, duracion: number): string {
  return `${hora}–${deMinutos(aMinutos(hora) + duracion)}`
}

/** Describe los días de atención: [1,2,3,4,5] → 'Lunes a viernes'. */
export function describirDias(dias: number[]): string {
  const orden = [...dias].sort((a, b) => a - b)
  const nombres = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo']
  if (orden.length === 0) return 'Sin días de atención'
  const consecutivos = orden.every((d, i) => i === 0 || d === orden[i - 1] + 1)
  const texto =
    orden.length > 1 && consecutivos
      ? `${nombres[orden[0] - 1]} a ${nombres[orden[orden.length - 1] - 1]}`
      : orden.map((d) => nombres[d - 1]).join(', ')
  return `${texto.charAt(0).toUpperCase()}${texto.slice(1)}`
}

/** Versión corta para tarjetas: [1,2,3,4,5] → 'Lun a vie'. */
export function describirDiasCorto(dias: number[]): string {
  const orden = [...dias].sort((a, b) => a - b)
  if (orden.length === 0) return ''
  const consecutivos = orden.every((d, i) => i === 0 || d === orden[i - 1] + 1)
  if (orden.length > 1 && consecutivos) {
    return `${DIAS_CORTOS[orden[0] - 1]} a ${DIAS_CORTOS[orden[orden.length - 1] - 1].toLowerCase()}`
  }
  return orden.map((d) => DIAS_CORTOS[d - 1]).join(', ')
}

/** Primer día, desde la fecha dada, en el que el proveedor atiende (busca hasta 14 días). */
export function primerDiaConAtencion(dias: number[], desde: string): string {
  let fecha = desde
  for (let i = 0; i < 14; i++) {
    if (dias.includes(diaSemana(fecha))) return fecha
    fecha = sumarDias(fecha, 1)
  }
  return desde
}
