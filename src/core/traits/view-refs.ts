import { trait } from 'koota'
import { type RapierRigidBody } from '@react-three/rapier'
import { type Group } from 'three'

export const PhysicsBodyRef = trait(() => ({ body: null as RapierRigidBody | null }))

export const VisualGroupRef = trait(() => ({ group: null as Group | null }))
