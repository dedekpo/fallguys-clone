export const GAME_CONFIG = {
  SCENE: {
    BACKGROUND_COLOR: '#1b2030',
    ORBIT_TARGET: [0, 1, 0] as [number, number, number],
    CAMERA: {
      POSITION: [4, 4, 6] as [number, number, number],
      FOV: 50,
    },
    LIGHTING: {
      AMBIENT_INTENSITY: 0.4,
      DIRECTIONAL: {
        POSITION: [8, 12, 6] as [number, number, number],
        INTENSITY: 1.1,
        SHADOW_MAP_SIZE: 1024,
      },
    },
  },
  FLOOR: {
    SIZE: 50,
    THICKNESS: 1,
    COLOR: '#8aab6b',
  },
  CHARACTER: {
    SPAWN_HEIGHT: 4,
    CAPSULE: {
      RADIUS: 0.4,
      HALF_HEIGHT: 0.4,
    },
    MOVEMENT: {
      MOVE_SPEED: 4,
      TURN_RATE_RAD_PER_SEC: 8,
    },
  },
}
