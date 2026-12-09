// Se ejecuta antes de cada archivo de pruebas.
import '@testing-library/jest-dom/vitest' // agrega toBeInTheDocument, toBeChecked, etc.
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

afterEach(() => {
  cleanup() // desmonta lo que se dibujó en la prueba anterior
  localStorage.clear() // cada prueba empieza sin datos guardados
  vi.restoreAllMocks() // quita los confirm simulados
})

/*
.test.ts y .test.tsx son archivos de prueba que se ejecutan con Vitest.
*/