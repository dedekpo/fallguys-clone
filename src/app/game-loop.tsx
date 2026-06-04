import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useKeyboardControls } from '@react-three/drei'
import { useRapier } from '@react-three/rapier'
import { world } from '../core/world'
import { runAnimationPhase } from '../core/systems/animation-system'
import { runCameraInputPhase } from '../core/systems/camera-input-system'
import { runCameraFollowPhase } from '../core/systems/camera-follow-system'
import {
  runCharacterInputPhase,
  type MoveControl,
} from '../core/systems/character-input-system'
import { runCharacterMovementPhase } from '../core/systems/character-movement-system'
import { runGroundCheckPhase } from '../core/systems/ground-check-system'
import { runPhysicsApplyPhase } from '../core/systems/physics-apply-system'
import { runSyncTransformPhase } from '../core/systems/sync-transform-system'
import { usePointerMouseLook } from '../features/input/use-pointer-mouse-look'
import { GAME_CONFIG } from '../data/game-config'

const { FIXED_TICK_SECONDS, MAX_DELTA_SECONDS } = GAME_CONFIG.LOOP

export function GameLoop() {
  const [, getKeys] = useKeyboardControls<MoveControl>()
  const { world: rapierWorld, rapier } = useRapier()
  const camera = useThree((s) => s.camera)
  const consumeMouseDelta = usePointerMouseLook()
  const accumulator = useRef(0)

  useFrame((_, delta) => {
    accumulator.current += Math.min(delta, MAX_DELTA_SECONDS)

    runCameraInputPhase(world, consumeMouseDelta())

    while (accumulator.current >= FIXED_TICK_SECONDS) {
      accumulator.current -= FIXED_TICK_SECONDS
      runCharacterInputPhase(world, getKeys())
      runCharacterMovementPhase(world, FIXED_TICK_SECONDS)
      runGroundCheckPhase(world, { world: rapierWorld, rapier })
      runPhysicsApplyPhase(world)
    }

    runSyncTransformPhase(world)
    runAnimationPhase(world)
    runCameraFollowPhase(world, camera, delta)
  })

  return null
}
