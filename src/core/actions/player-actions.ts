import { type Entity, type World } from 'koota'
import { type RapierRigidBody } from '@react-three/rapier'
import { type Group } from 'three'
import { Facing, MoveInput, Player, Velocity } from '../character/traits'
import { PhysicsBodyRef, VisualGroupRef } from '../character/view-refs'

export function spawnPlayer(world: World, body: RapierRigidBody, group: Group): Entity {
  return world.spawn(
    Player,
    MoveInput,
    Velocity,
    Facing,
    PhysicsBodyRef({ body }),
    VisualGroupRef({ group }),
  )
}
