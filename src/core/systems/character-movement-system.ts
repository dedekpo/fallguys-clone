import { type Entity, type World } from 'koota'
import { Facing, MoveInput, Player } from '../character/traits'
import { approachAngle } from '../character/movement-math'
import { GAME_CONFIG } from '../../data/game-config'

export interface CharacterPhysicsHandle {
  setHorizontalVelocity(vx: number, vz: number): void
}

export interface CharacterVisualHandle {
  setYaw(angle: number): void
}

export interface CharacterHandles {
  physics: CharacterPhysicsHandle
  visual: CharacterVisualHandle
}

export type CharacterHandleLookup = (entity: Entity) => CharacterHandles | undefined

export function runCharacterMovementPhase(
  world: World,
  dt: number,
  lookup: CharacterHandleLookup,
) {
  const { MOVE_SPEED, TURN_RATE_RAD_PER_SEC } = GAME_CONFIG.CHARACTER.MOVEMENT
  const maxStep = TURN_RATE_RAD_PER_SEC * dt

  world.query(Player, MoveInput, Facing).updateEach(([input, facing], entity) => {
    const handles = lookup(entity)
    if (!handles) return

    handles.physics.setHorizontalVelocity(input.x * MOVE_SPEED, input.z * MOVE_SPEED)

    const len = Math.hypot(input.x, input.z)
    if (len > 0.001) {
      const targetAngle = Math.atan2(input.x, input.z)
      facing.angle = approachAngle(facing.angle, targetAngle, maxStep)
    }

    handles.visual.setYaw(facing.angle)
  })
}
