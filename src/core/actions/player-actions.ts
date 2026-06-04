import { type Entity, type World } from 'koota'
import { type RapierRigidBody } from '@react-three/rapier'
import { type Group } from 'three'
import { CameraRig } from '../traits/camera'
import { Facing, JumpInput, MoveInput, Player, Velocity } from '../traits/character'
import { PhysicsBodyRef, VisualGroupRef } from '../traits/view-refs'

export function spawnPlayer(world: World, body: RapierRigidBody, group: Group): Entity {
  return world.spawn(
    Player,
    MoveInput,
    JumpInput,
    Velocity,
    Facing,
    CameraRig,
    PhysicsBodyRef({ body }),
    VisualGroupRef({ group }),
  )
}
