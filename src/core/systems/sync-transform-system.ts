import { type World } from 'koota'
import { Facing } from '../character/traits'
import { VisualGroupRef } from '../character/view-refs'

export function runSyncTransformPhase(world: World) {
  world.query(Facing, VisualGroupRef).updateEach(([facing, ref]) => {
    const group = ref.group
    if (!group) return
    group.rotation.y = facing.angle
  })
}
