import type { Mascota } from '../../types/mascota'
import { NOMBRE_ESPECIE } from '../../types/mascota'

interface TarjetaMascotaProps {
  mascota: Mascota
  onEditar: (mascota: Mascota) => void
  onEliminar: (mascota: Mascota) => void
}

export function TarjetaMascota({ mascota, onEditar, onEliminar }: TarjetaMascotaProps) {
  return (
    <li className="mascota">
      <div className="datos">
        <p className="datos__nombre">{mascota.nombre}</p>
        <p className="texto-suave">
          {NOMBRE_ESPECIE[mascota.especie]} · {mascota.edad} {mascota.edad === 1 ? 'año' : 'años'}
        </p>
      </div>
      <div className="mascota__acciones">
        <button type="button" className="boton boton--secundario boton--pequeno" aria-label={`Editar a ${mascota.nombre}`} onClick={() => onEditar(mascota)}>
          Editar
        </button>
        <button type="button" className="boton boton--peligro boton--pequeno" aria-label={`Eliminar a ${mascota.nombre}`} onClick={() => onEliminar(mascota)}>
          Eliminar
        </button>
      </div>
    </li>
  )
}
