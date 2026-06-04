import { useEffect, useMemo, useRef } from 'react'
import {
  CapsuleCollider,
  RigidBody,
  type RapierRigidBody,
} from '@react-three/rapier'
import { useAnimations, useGLTF } from '@react-three/drei'
import { type AnimationClip, type Group } from 'three'
import { SkeletonUtils } from 'three-stdlib'
import { world } from '../../core/world'
import { spawnPlayer } from '../../core/actions/player-actions'
import {
  type CharacterAnimation,
  type CharacterAnimationActions,
} from '../../core/traits/animation'
import { GAME_CONFIG } from '../../data/game-config'
import { CharacterModel } from './character-model'

const MODEL_PATH = '/models/guy-transformed.glb'

const { CAPSULE, SPAWN_HEIGHT } = GAME_CONFIG.CHARACTER
const MODEL_OFFSET_Y = -(CAPSULE.HALF_HEIGHT + CAPSULE.RADIUS)

interface CharacterClip extends AnimationClip {
  name: CharacterAnimation
}

export function Character() {
  const bodyRef = useRef<RapierRigidBody>(null)
  const modelGroupRef = useRef<Group>(null)

  const { scene, animations } = useGLTF(MODEL_PATH)
  const sceneClone = useMemo(() => SkeletonUtils.clone(scene), [scene])
  const { actions } = useAnimations(animations as CharacterClip[], modelGroupRef)

  useEffect(() => {
    const body = bodyRef.current
    const group = modelGroupRef.current
    if (!body || !group) return
    const entity = spawnPlayer(world, body, group, actions as CharacterAnimationActions)
    return () => entity.destroy()
  }, [actions])

  return (
    <RigidBody
      ref={bodyRef}
      colliders={false}
      position={[0, SPAWN_HEIGHT, 0]}
      enabledRotations={[false, false, false]}
    >
      <CapsuleCollider args={[CAPSULE.HALF_HEIGHT, CAPSULE.RADIUS]} />
      <group ref={modelGroupRef} position={[0, MODEL_OFFSET_Y, 0]}>
        <CharacterModel sceneClone={sceneClone} />
      </group>
    </RigidBody>
  )
}

useGLTF.preload(MODEL_PATH)
