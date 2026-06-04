import { trait } from 'koota'
import { type AnimationAction } from 'three'

// Canonical list of animation clips packaged with the character GLB.
// The string literals must match the clip names inside the GLB exactly.
export type CharacterAnimation =
  // Triggered when the player presses dive while airborne. Plays the dive start
  // animation, then transitions to the dive loop while still airborne.
  | 'FG_Dive_Start'
  // Loops in mid-air after the dive start animation ends.
  | 'FG_Dive_Loop'
  // Plays on contact when the player lands while in dive mode.
  | 'FG_Dive_Land'
  // Plays after dive land to bring the character back upright.
  | 'FG_Dive_GetUp'
  // Default standing animation when the player is not moving.
  | 'FG_Idle_A'
  // Long-airborne fall animation for big drops.
  | 'FG_Fall_A'
  // Mid-air pose during a jump; plays once jump start ends and the player is still airborne.
  | 'FG_Jump_MidAir_A'
  // Triggered when the player presses space to jump.
  | 'FG_Jump_Start_A'
  // Hard landing after an extended airborne period.
  | 'FG_Landing_A'
  // Ragdoll — reserved for later phases.
  | 'FG_Ragdoll_A'
  // Running locomotion — triggered when the player holds shift while moving.
  | 'FG_Run_A'
  // Walking locomotion — default movement animation.
  | 'FG_Walk_A'

// Phase-1 grounded locomotion animations (mutually exclusive at any moment).
export type LocomotionAnimation = Extract<CharacterAnimation, 'FG_Idle_A' | 'FG_Walk_A' | 'FG_Run_A'>

export type CharacterAnimationActions = Record<CharacterAnimation, AnimationAction | null>

export const AnimationActionsRef = trait(() => ({
  actions: null as CharacterAnimationActions | null,
}))

export const Locomotion = trait(() => ({
  current: 'FG_Idle_A' as LocomotionAnimation,
}))
