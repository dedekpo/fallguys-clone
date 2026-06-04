export type Vec3Tuple = [number, number, number]

export function normalize2D(x: number, z: number): [number, number] {
  const len = Math.hypot(x, z)
  if (len === 0) return [0, 0]
  return [x / len, z / len]
}

export function rotateXZByYaw(x: number, z: number, yaw: number): [number, number] {
  const cos = Math.cos(yaw)
  const sin = Math.sin(yaw)
  return [x * cos + z * sin, -x * sin + z * cos]
}
