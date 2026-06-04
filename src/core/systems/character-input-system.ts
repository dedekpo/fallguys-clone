import { type World } from 'koota'
import { JumpInput, MoveInput, Player } from '../traits/character'
import { normalize2D } from '../math/vec'

export type MoveControl = 'forward' | 'back' | 'left' | 'right' | 'jump'

export type MoveKeyState = Record<MoveControl, boolean>

export function runCharacterInputPhase(world: World, keys: MoveKeyState) {
  const rawX = (keys.right ? 1 : 0) - (keys.left ? 1 : 0)
  const rawZ = (keys.back ? 1 : 0) - (keys.forward ? 1 : 0)
  const [x, z] = normalize2D(rawX, rawZ)

  world.query(Player, MoveInput).updateEach(([input]) => {
    input.x = x
    input.z = z
  })

  world.query(Player, JumpInput).updateEach(([jump]) => {
    if (keys.jump) jump.requested = true
  })
}
