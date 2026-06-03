import { type KeyboardControlsEntry } from '@react-three/drei'
import { type MoveControl } from '../../core/character/input-types'

export const movementKeyboardMap: KeyboardControlsEntry<MoveControl>[] = [
  { name: 'forward', keys: ['ArrowUp', 'KeyW'] },
  { name: 'back', keys: ['ArrowDown', 'KeyS'] },
  { name: 'left', keys: ['ArrowLeft', 'KeyA'] },
  { name: 'right', keys: ['ArrowRight', 'KeyD'] },
]
