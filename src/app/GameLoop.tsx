import { useFrame } from '@react-three/fiber'
import { useKeyboardControls } from '@react-three/drei'
import { world } from '../core/world'
import { runCharacterInputPhase } from '../core/systems/character-input-system'
import { runCharacterMovementPhase } from '../core/systems/character-movement-system'
import { type MoveControl } from '../platform/input/keyboard-map'
import { lookupCharacterHandles } from '../view/character/character-handles'

export function GameLoop() {
  const [, getKeys] = useKeyboardControls<MoveControl>()

  useFrame((_, delta) => {
    runCharacterInputPhase(world, getKeys())
    runCharacterMovementPhase(world, delta, lookupCharacterHandles)
  })

  return null
}
