import { describe, expect, it } from 'vitest'
import { sumar, VERSION } from './math'

describe('sumar', () => {
  it('suma dos números enteros', () => {
    expect(sumar(2, 3)).toBe(5)
  })

  it('suma números negativos', () => {
    expect(sumar(-2, -3)).toBe(-5)
  })
})

describe('VERSION', () => {
  it('expone la versión de la app', () => {
    expect(VERSION).toBe('1.0.0')
  })
})
