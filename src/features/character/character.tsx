import { useEffect, useRef } from 'react'
import {
  CapsuleCollider,
  RigidBody,
  type RapierRigidBody,
} from '@react-three/rapier'
import { type Group } from 'three'
import { world } from '../../core/world'
import { spawnPlayer } from '../../core/actions/player-actions'
import { GAME_CONFIG } from '../../data/game-config'
import { CharacterModel } from './character-model'

const { CAPSULE, SPAWN_HEIGHT } = GAME_CONFIG.CHARACTER
const MODEL_OFFSET_Y = -(CAPSULE.HALF_HEIGHT + CAPSULE.RADIUS)

export function Character() {
  const bodyRef = useRef<RapierRigidBody>(null)
  const modelGroupRef = useRef<Group>(null)

  useEffect(() => {
    const body = bodyRef.current
    const group = modelGroupRef.current
    if (!body || !group) return
    const entity = spawnPlayer(world, body, group)
    return () => entity.destroy()
  }, [])

  return (
    <RigidBody
      ref={bodyRef}
      colliders={false}
      position={[0, SPAWN_HEIGHT, 0]}
      enabledRotations={[false, false, false]}
    >
      <CapsuleCollider args={[CAPSULE.HALF_HEIGHT, CAPSULE.RADIUS]} />
      <group ref={modelGroupRef} position={[0, MODEL_OFFSET_Y, 0]}>
        <CharacterModel />
      </group>
    </RigidBody>
  )
}
