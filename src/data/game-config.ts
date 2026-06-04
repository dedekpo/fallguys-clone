import { type Vec3Tuple } from '../core/math/vec'

export const GAME_CONFIG = {
  SCENE: {
    BACKGROUND_COLOR: '#1b2030',
    CAMERA: {
      POSITION: [0, 4, 6] as Vec3Tuple,
      FOV: 50,
    },
    LIGHTING: {
      AMBIENT_INTENSITY: 0.4,
      DIRECTIONAL: {
        POSITION: [8, 12, 6] as Vec3Tuple,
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
      WALK_SPEED: 2.5,
      RUN_SPEED: 5,
      TURN_RATE_RAD_PER_SEC: 8,
      INPUT_DEADZONE: 0.001,
      IDLE_VELOCITY_THRESHOLD: 0.05,
    },
    JUMP: {
      IMPULSE_VELOCITY: 6,
      GROUND_CHECK_DISTANCE: 0.1,
    },
  },
  LOOP: {
    FIXED_TICK_SECONDS: 1 / 60,
    MAX_DELTA_SECONDS: 0.25,
  },
  ANIMATION: {
    CROSSFADE_DURATION: 0.2,
  },
  CAMERA: {
    DISTANCE: 6,
    TARGET_HEIGHT: 1.8,
    INITIAL_YAW: 0,
    INITIAL_PITCH: 0.45,
    MIN_PITCH: 0.08,
    MAX_PITCH: 1.2,
    MOUSE_SENSITIVITY: 0.0025,
    FOLLOW_LERP_RATE: 10,
  },
}
