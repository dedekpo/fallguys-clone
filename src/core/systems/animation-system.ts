import { type World } from 'koota'
import {
  AnimationActionsRef,
  Locomotion,
  type LocomotionAnimation,
} from '../traits/animation'
import { Player, RunIntent, Velocity } from '../traits/character'
import { GAME_CONFIG } from '../../data/game-config'

const { IDLE_VELOCITY_THRESHOLD } = GAME_CONFIG.CHARACTER.MOVEMENT
const { CROSSFADE_DURATION } = GAME_CONFIG.ANIMATION

function pickLocomotion(speed: number, wantsToRun: boolean): LocomotionAnimation {
  if (speed < IDLE_VELOCITY_THRESHOLD) return 'FG_Idle_A'
  if (wantsToRun) return 'FG_Run_A'
  return 'FG_Walk_A'
}

export function runAnimationPhase(world: World) {
  world
    .query(Player, Velocity, RunIntent, Locomotion, AnimationActionsRef)
    .updateEach(([vel, intent, locomotion, ref]) => {
      const actions = ref.actions
      if (!actions) return

      const speed = Math.hypot(vel.x, vel.z)
      const target = pickLocomotion(speed, intent.wantsToRun)
      if (target === locomotion.current) return

      const prev = actions[locomotion.current]
      const next = actions[target]
      if (!next) return

      prev?.fadeOut(CROSSFADE_DURATION)
      next.reset().fadeIn(CROSSFADE_DURATION).play()

      locomotion.current = target
    })
}
