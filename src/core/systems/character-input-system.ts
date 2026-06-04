import { type World } from 'koota'
import { CameraRig } from '../traits/camera'
import { JumpInput, MoveInput, Player, RunIntent } from '../traits/character'
import { normalize2D, rotateXZByYaw } from '../math/vec'

export type MoveControl = 'forward' | 'back' | 'left' | 'right' | 'jump' | 'run'

export type MoveKeyState = Record<MoveControl, boolean>

export function runCharacterInputPhase(world: World, keys: MoveKeyState) {
  const rawX = (keys.right ? 1 : 0) - (keys.left ? 1 : 0)
  const rawZ = (keys.back ? 1 : 0) - (keys.forward ? 1 : 0)
  const [localX, localZ] = normalize2D(rawX, rawZ)

  world.query(Player, MoveInput, CameraRig).updateEach(([input, rig]) => {
    const [worldX, worldZ] = rotateXZByYaw(localX, localZ, rig.yaw)
    input.x = worldX
    input.z = worldZ
  })

  world.query(Player, RunIntent).updateEach(([intent]) => {
    intent.wantsToRun = keys.run
  })

  world.query(Player, JumpInput).updateEach(([jump]) => {
    if (keys.jump) jump.requested = true
  })
}
