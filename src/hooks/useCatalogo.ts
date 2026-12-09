import { useState } from 'react'
import * as catalogoService from '../services/catalogoService'
import type { ItemCatalogo } from '../services/catalogoService'
import type { FiltroEspecie } from '../types/mascota'
import { useRecurso } from './useRecurso'

/** Catálogo de proveedores con filtro por especie. */
export function useCatalogo() {
  const [filtro, setFiltro] = useState<FiltroEspecie>('todas')
  const { datos, cargando, error } = useRecurso<ItemCatalogo[]>(() => catalogoService.listar(filtro), [], [filtro])
  return { items: datos, filtro, setFiltro, cargando, error }
}
