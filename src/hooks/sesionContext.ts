import { createContext } from 'react'
import type { useAuth } from './useAuth'

/** La sesión se comparte con todas las pantallas mediante un contexto. */
export const SesionContext = createContext<ReturnType<typeof useAuth> | null>(null)
