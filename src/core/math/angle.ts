const TAU = Math.PI * 2

export function shortestAngleDelta(from: number, to: number): number {
  let delta = (to - from) % TAU
  if (delta > Math.PI) delta -= TAU
  if (delta < -Math.PI) delta += TAU
  return delta
}

export function approachAngle(current: number, target: number, maxStep: number): number {
  const delta = shortestAngleDelta(current, target)
  if (Math.abs(delta) <= maxStep) return target
  return current + Math.sign(delta) * maxStep
}
