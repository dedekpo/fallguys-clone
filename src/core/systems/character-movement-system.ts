import { type World } from 'koota'
import { Facing, MoveInput, Player, RunIntent, Velocity } from '../traits/character'
import { approachAngle } from '../math/angle'
import { GAME_CONFIG } from '../../data/game-config'

export function runCharacterMovementPhase(world: World, dt: number) {
  const { WALK_SPEED, RUN_SPEED, TURN_RATE_RAD_PER_SEC, INPUT_DEADZONE } =
    GAME_CONFIG.CHARACTER.MOVEMENT
  const maxStep = TURN_RATE_RAD_PER_SEC * dt

  world.query(Player, MoveInput, RunIntent, Velocity, Facing).updateEach(
    ([input, intent, vel, facing]) => {
      const speed = intent.wantsToRun ? RUN_SPEED : WALK_SPEED
      vel.x = input.x * speed
      vel.z = input.z * speed

      const len = Math.hypot(input.x, input.z)
      if (len > INPUT_DEADZONE) {
        const targetAngle = Math.atan2(input.x, input.z)
        facing.angle = approachAngle(facing.angle, targetAngle, maxStep)
      }
    },
  )
}
