import { type World } from 'koota'
import { MoveInput, Player } from '../character/traits'
import { type MoveKeyState } from '../character/input-types'
import { normalize2D } from '../math/vec'

export function runCharacterInputPhase(world: World, keys: MoveKeyState) {
  const rawX = (keys.right ? 1 : 0) - (keys.left ? 1 : 0)
  const rawZ = (keys.back ? 1 : 0) - (keys.forward ? 1 : 0)
  const [x, z] = normalize2D(rawX, rawZ)

  world.query(Player, MoveInput).updateEach(([input]) => {
    input.x = x
    input.z = z
  })
}
