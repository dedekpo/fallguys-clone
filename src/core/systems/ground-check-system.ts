import { type World as KootaWorld } from 'koota'
import { type RapierContext } from '@react-three/rapier'
import { Grounded, Player } from '../traits/character'
import { PhysicsBodyRef } from '../traits/view-refs'
import { GAME_CONFIG } from '../../data/game-config'

const { RADIUS, HALF_HEIGHT } = GAME_CONFIG.CHARACTER.CAPSULE
const { GROUND_CHECK_DISTANCE } = GAME_CONFIG.CHARACTER.JUMP
const CAPSULE_BOTTOM_OFFSET = HALF_HEIGHT + RADIUS

export type RapierPhysics = Pick<RapierContext, 'world' | 'rapier'>

export function runGroundCheckPhase(world: KootaWorld, physics: RapierPhysics) {
  const { rapier, world: rapierWorld } = physics

  world.query(Player, PhysicsBodyRef).updateEach(([ref], entity) => {
    const body = ref.body
    if (!body) return

    const t = body.translation()
    const origin = { x: t.x, y: t.y - CAPSULE_BOTTOM_OFFSET, z: t.z }
    const ray = new rapier.Ray(origin, { x: 0, y: -1, z: 0 })
    const hit = rapierWorld.castRay(
      ray,
      GROUND_CHECK_DISTANCE,
      true,
      undefined,
      undefined,
      undefined,
      body,
    )

    const isGrounded = hit !== null
    const wasGrounded = entity.has(Grounded)
    if (isGrounded && !wasGrounded) entity.add(Grounded)
    else if (!isGrounded && wasGrounded) entity.remove(Grounded)
  })
}
