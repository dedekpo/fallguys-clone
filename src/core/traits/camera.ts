import { trait } from 'koota'
import { GAME_CONFIG } from '../../data/game-config'

export const CameraRig = trait(() => ({
  yaw: GAME_CONFIG.CAMERA.INITIAL_YAW,
  pitch: GAME_CONFIG.CAMERA.INITIAL_PITCH,
}))
