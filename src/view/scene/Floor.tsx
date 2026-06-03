import { RigidBody } from '@react-three/rapier'
import { GAME_CONFIG } from '../../data/game-config'

const { SIZE, THICKNESS, COLOR } = GAME_CONFIG.FLOOR

export function Floor() {
  return (
    <RigidBody type="fixed" colliders="cuboid">
      <mesh receiveShadow position={[0, -THICKNESS / 2, 0]}>
        <boxGeometry args={[SIZE, THICKNESS, SIZE]} />
        <meshStandardMaterial color={COLOR} />
      </mesh>
    </RigidBody>
  )
}
