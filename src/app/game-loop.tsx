import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useKeyboardControls } from '@react-three/drei'
import { useRapier } from '@react-three/rapier'
import { world } from '../core/world'
import {
  runCharacterInputPhase,
  type MoveControl,
} from '../core/systems/character-input-system'
import { runCharacterMovementPhase } from '../core/systems/character-movement-system'
import { runGroundCheckPhase } from '../core/systems/ground-check-system'
import { runPhysicsApplyPhase } from '../core/systems/physics-apply-system'
import { runSyncTransformPhase } from '../core/systems/sync-transform-system'
import { GAME_CONFIG } from '../data/game-config'

const { FIXED_TICK_SECONDS, MAX_DELTA_SECONDS } = GAME_CONFIG.LOOP

export function GameLoop() {
  const [, getKeys] = useKeyboardControls<MoveControl>()
  const { world: rapierWorld, rapier } = useRapier()
  const accumulator = useRef(0)

  useFrame((_, delta) => {
    accumulator.current += Math.min(delta, MAX_DELTA_SECONDS)

    while (accumulator.current >= FIXED_TICK_SECONDS) {
      accumulator.current -= FIXED_TICK_SECONDS
      runCharacterInputPhase(world, getKeys())
      runCharacterMovementPhase(world, FIXED_TICK_SECONDS)
      runGroundCheckPhase(world, { world: rapierWorld, rapier })
      runPhysicsApplyPhase(world)
    }

    runSyncTransformPhase(world)
  })

  return null
}
