import { type World } from 'koota'
import { Facing, MoveInput, Player, Velocity } from '../character/traits'
import { approachAngle } from '../character/movement-math'
import { GAME_CONFIG } from '../../data/game-config'

export function runCharacterMovementPhase(world: World, dt: number) {
  const { MOVE_SPEED, TURN_RATE_RAD_PER_SEC, INPUT_DEADZONE } = GAME_CONFIG.CHARACTER.MOVEMENT
  const maxStep = TURN_RATE_RAD_PER_SEC * dt

  world.query(Player, MoveInput, Velocity, Facing).updateEach(([input, vel, facing]) => {
    vel.x = input.x * MOVE_SPEED
    vel.z = input.z * MOVE_SPEED

    const len = Math.hypot(input.x, input.z)
    if (len > INPUT_DEADZONE) {
      const targetAngle = Math.atan2(input.x, input.z)
      facing.angle = approachAngle(facing.angle, targetAngle, maxStep)
    }
  })
}
