import { type Entity, type World } from 'koota'
import { type RapierRigidBody } from '@react-three/rapier'
import { type Group } from 'three'
import {
  AnimationActionsRef,
  Locomotion,
  type CharacterAnimationActions,
} from '../traits/animation'
import { CameraRig } from '../traits/camera'
import {
  Facing,
  JumpInput,
  MoveInput,
  Player,
  RunIntent,
  Velocity,
} from '../traits/character'
import { PhysicsBodyRef, VisualGroupRef } from '../traits/view-refs'

export function spawnPlayer(
  world: World,
  body: RapierRigidBody,
  group: Group,
  actions: CharacterAnimationActions,
): Entity {
  // Seed the mixer with the default idle clip so something is playing
  // before the animation system runs its first crossfade.
  actions.FG_Idle_A?.reset().play()

  return world.spawn(
    Player,
    MoveInput,
    JumpInput,
    Velocity,
    Facing,
    CameraRig,
    RunIntent,
    Locomotion,
    PhysicsBodyRef({ body }),
    VisualGroupRef({ group }),
    AnimationActionsRef({ actions }),
  )
}
