export function clamp(value: number, min: number, max: number): number {
  if (value < min) return min
  if (value > max) return max
  return value
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t
}

export function smoothFactor(rate: number, dt: number): number {
  return 1 - Math.exp(-rate * dt)
}
