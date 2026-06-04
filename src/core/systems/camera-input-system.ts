import { type World } from 'koota'
import { CameraRig } from '../traits/camera'
import { Player } from '../traits/character'
import { clamp } from '../math/scalar'
import { GAME_CONFIG } from '../../data/game-config'

export type MouseLookDelta = { dx: number; dy: number }

const { MOUSE_SENSITIVITY, MIN_PITCH, MAX_PITCH } = GAME_CONFIG.CAMERA

export function runCameraInputPhase(world: World, mouse: MouseLookDelta) {
  if (mouse.dx === 0 && mouse.dy === 0) return

  world.query(Player, CameraRig).updateEach(([rig]) => {
    rig.yaw -= mouse.dx * MOUSE_SENSITIVITY
    rig.pitch = clamp(rig.pitch + mouse.dy * MOUSE_SENSITIVITY, MIN_PITCH, MAX_PITCH)
  })
}
