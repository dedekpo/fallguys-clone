import { type KeyboardControlsEntry } from '@react-three/drei'

export type MoveControl = 'forward' | 'back' | 'left' | 'right'

export type MoveKeyState = Record<MoveControl, boolean>

export const movementKeyboardMap: KeyboardControlsEntry<MoveControl>[] = [
  { name: 'forward', keys: ['ArrowUp', 'KeyW'] },
  { name: 'back', keys: ['ArrowDown', 'KeyS'] },
  { name: 'left', keys: ['ArrowLeft', 'KeyA'] },
  { name: 'right', keys: ['ArrowRight', 'KeyD'] },
]
