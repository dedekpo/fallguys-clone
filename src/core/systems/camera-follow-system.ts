import { type World } from 'koota'
import { type Camera, Vector3 } from 'three'
import { CameraRig } from '../traits/camera'
import { Player } from '../traits/character'
import { VisualGroupRef } from '../traits/view-refs'
import { smoothFactor } from '../math/scalar'
import { GAME_CONFIG } from '../../data/game-config'

const { DISTANCE, TARGET_HEIGHT, FOLLOW_LERP_RATE } = GAME_CONFIG.CAMERA

const target = new Vector3()
const desired = new Vector3()

export function runCameraFollowPhase(world: World, camera: Camera, dt: number) {
  const t = smoothFactor(FOLLOW_LERP_RATE, dt)

  world.query(Player, CameraRig, VisualGroupRef).updateEach(([rig, ref]) => {
    const group = ref.group
    if (!group) return

    // Read the visual group's interpolated world position so the camera
    // tracks the same smoothed value @react-three/rapier renders the mesh at.
    group.updateWorldMatrix(true, false)
    group.getWorldPosition(target)
    target.y += TARGET_HEIGHT

    const cosPitch = Math.cos(rig.pitch)
    desired.set(
      target.x + Math.sin(rig.yaw) * cosPitch * DISTANCE,
      target.y + Math.sin(rig.pitch) * DISTANCE,
      target.z + Math.cos(rig.yaw) * cosPitch * DISTANCE,
    )

    camera.position.lerp(desired, t)
    camera.lookAt(target)
  })
}
