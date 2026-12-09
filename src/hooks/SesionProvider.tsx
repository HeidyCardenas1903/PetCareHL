import type { ReactNode } from 'react'
import { SesionContext } from './sesionContext'
import { useAuth } from './useAuth'

export function SesionProvider({ children }: { children: ReactNode }) {
  const auth = useAuth()
  return <SesionContext.Provider value={auth}>{children}</SesionContext.Provider>
}
