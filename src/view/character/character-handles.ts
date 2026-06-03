import { type Entity } from 'koota'
import {
  type CharacterHandles,
  type CharacterHandleLookup,
} from '../../core/systems/character-movement-system'

const handles = new Map<Entity, CharacterHandles>()

export function registerCharacterHandles(entity: Entity, h: CharacterHandles) {
  handles.set(entity, h)
}

export function unregisterCharacterHandles(entity: Entity) {
  handles.delete(entity)
}

export const lookupCharacterHandles: CharacterHandleLookup = (entity) => handles.get(entity)
