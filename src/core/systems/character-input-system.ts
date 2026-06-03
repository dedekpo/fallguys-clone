import { type World } from 'koota'
import { MoveInput, Player } from '../character/traits'
import { type MoveKeyState } from '../../platform/input/keyboard-map'

export function runCharacterInputPhase(world: World, keys: MoveKeyState) {
  const rawX = (keys.right ? 1 : 0) - (keys.left ? 1 : 0)
  const rawZ = (keys.back ? 1 : 0) - (keys.forward ? 1 : 0)
  const len = Math.hypot(rawX, rawZ)
  const x = len > 0 ? rawX / len : 0
  const z = len > 0 ? rawZ / len : 0

  world.query(Player, MoveInput).updateEach(([input]) => {
    input.x = x
    input.z = z
  })
}
