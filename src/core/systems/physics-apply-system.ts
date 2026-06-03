import { type World } from 'koota'
import { Player, Velocity } from '../character/traits'
import { PhysicsBodyRef } from '../character/view-refs'

export function runPhysicsApplyPhase(world: World) {
  world.query(Player, Velocity, PhysicsBodyRef).updateEach(([vel, ref]) => {
    const body = ref.body
    if (!body) return
    const currentY = body.linvel().y
    body.setLinvel({ x: vel.x, y: currentY, z: vel.z }, true)
  })
}
