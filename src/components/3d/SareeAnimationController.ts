import * as THREE from 'three'

export type SareeClipName = 'Idle' | 'Walk' | 'StandToSit' | 'Sit'

export interface SareeAnimationState {
  /** 0..1 progress through Beat 3 walk-in */
  walkProgress: number
  /** 0..1 progress through Beat 4 stand-to-sit & seated hold */
  sitProgress: number
}

/**
 * Evaluates the GLB's skeletal clips directly from GSAP ScrollTrigger progress
 * so forward, reverse, and fast scroll scrubbing stay 100% deterministic with zero drift.
 */
export function applyScrollScrubbedPose(
  mixer: THREE.AnimationMixer,
  actions: Partial<Record<SareeClipName, THREE.AnimationAction>>,
  state: SareeAnimationState,
) {
  const walkAction = actions.Walk
  const standToSitAction = actions.StandToSit
  const sitAction = actions.Sit
  const idleAction = actions.Idle

  // Reset all action weights before blending
  for (const action of Object.values(actions)) {
    if (!action) continue
    action.enabled = true
    action.paused = true
    action.setEffectiveWeight(0)
    action.play()
  }

  const { walkProgress, sitProgress } = state

  if (sitProgress > 0.001 && standToSitAction && sitAction) {
    const standToSitDur = standToSitAction.getClip().duration || 1.833
    const sitDur = sitAction.getClip().duration || 5.042

    // 0.00 -> 0.72 of Beat 4: StandToSit clip; 0.72 -> 1.00: transition into Sit
    if (sitProgress < 0.72) {
      const t = sitProgress / 0.72
      standToSitAction.time = Math.min(standToSitDur - 0.001, t * standToSitDur)
      standToSitAction.setEffectiveWeight(1)
    } else {
      const blend = Math.min(1, (sitProgress - 0.72) / 0.18)
      standToSitAction.time = standToSitDur - 0.001
      standToSitAction.setEffectiveWeight(1 - blend)

      const sitT = ((sitProgress - 0.72) / 0.28) * 0.35
      sitAction.time = (sitT * sitDur) % sitDur
      sitAction.setEffectiveWeight(blend)
    }
  } else if (walkProgress > 0.001 && walkAction) {
    const walkDur = walkAction.getClip().duration || 1.042
    // 2.5 full walk cycles across Beat 3 scroll range
    const totalWalkTime = walkProgress * walkDur * 2.5
    walkAction.time = totalWalkTime % walkDur
    walkAction.setEffectiveWeight(1)
  } else if (idleAction) {
    idleAction.time = 0
    idleAction.setEffectiveWeight(1)
  }

  mixer.update(0)
}
