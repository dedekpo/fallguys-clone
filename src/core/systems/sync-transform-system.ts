import { type World } from 'koota'
import { Facing } from '../traits/character'
import { VisualGroupRef } from '../traits/view-refs'

export function runSyncTransformPhase(world: World) {
  world.query(Facing, VisualGroupRef).updateEach(([facing, ref]) => {
    const group = ref.group
    if (!group) return
    group.rotation.y = facing.angle
  })
}
