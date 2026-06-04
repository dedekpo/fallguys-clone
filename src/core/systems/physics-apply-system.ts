import { type World } from 'koota'
import { Grounded, JumpInput, Player, Velocity } from '../traits/character'
import { PhysicsBodyRef } from '../traits/view-refs'
import { GAME_CONFIG } from '../../data/game-config'

const { IMPULSE_VELOCITY } = GAME_CONFIG.CHARACTER.JUMP

export function runPhysicsApplyPhase(world: World) {
  world.query(Player, Velocity, JumpInput, PhysicsBodyRef).updateEach(([vel, jump, ref], entity) => {
    const body = ref.body
    if (!body) return

    const shouldJump = jump.requested && entity.has(Grounded)
    const yVelocity = shouldJump ? IMPULSE_VELOCITY : body.linvel().y
    body.setLinvel({ x: vel.x, y: yVelocity, z: vel.z }, true)

    if (shouldJump) entity.remove(Grounded)
    jump.requested = false
  })
}
