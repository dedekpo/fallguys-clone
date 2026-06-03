export type Vec3Tuple = [number, number, number]

export function normalize2D(x: number, z: number): [number, number] {
  const len = Math.hypot(x, z)
  if (len === 0) return [0, 0]
  return [x / len, z / len]
}
