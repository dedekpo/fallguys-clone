import { trait } from 'koota'

export const Player = trait()

export const MoveInput = trait(() => ({ x: 0, z: 0 }))

export const JumpInput = trait(() => ({ requested: false }))

export const RunIntent = trait(() => ({ wantsToRun: false }))

export const Velocity = trait(() => ({ x: 0, z: 0 }))

export const Facing = trait(() => ({ angle: 0 }))

export const Grounded = trait()
