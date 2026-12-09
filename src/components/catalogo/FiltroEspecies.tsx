import { ESPECIES, ETIQUETA_ESPECIE } from '../../types/mascota'
import type { FiltroEspecie } from '../../types/mascota'

interface FiltroEspeciesProps {
  filtro: FiltroEspecie
  onCambiar: (filtro: FiltroEspecie) => void
}

const OPCIONES: { valor: FiltroEspecie; texto: string }[] = [
  { valor: 'todas', texto: 'Todas' },
  ...ESPECIES.map((e) => ({ valor: e, texto: ETIQUETA_ESPECIE[e] })),
]

/** Botones para elegir la especie: Todas, Perros, Gatos, Roedores y Aves. */
export function FiltroEspecies({ filtro, onCambiar }: FiltroEspeciesProps) {
  return (
    <div className="filtro" role="group" aria-label="Filtrar por especie">
      {OPCIONES.map((o) => (
        <button key={o.valor} type="button" className="filtro__opcion" aria-pressed={filtro === o.valor} onClick={() => onCambiar(o.valor)}>
          {o.texto}
        </button>
      ))}
    </div>
  )
}
