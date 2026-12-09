import type { Rol } from '../../types/usuario'

interface SelectorRolProps {
  rol: Rol
  onCambiar: (rol: Rol) => void
}

/** "Soy Propietario / Soy Proveedor": cambia el tipo de cuenta. */
export function SelectorRol({ rol, onCambiar }: SelectorRolProps) {
  return (
    <div className="pestanas" role="group" aria-label="Tipo de cuenta">
      <button type="button" className="pestanas__opcion" aria-pressed={rol === 'propietario'} onClick={() => onCambiar('propietario')}>
        Soy Propietario
      </button>
      <button type="button" className="pestanas__opcion" aria-pressed={rol === 'proveedor'} onClick={() => onCambiar('proveedor')}>
        Soy Proveedor
      </button>
    </div>
  )
}
