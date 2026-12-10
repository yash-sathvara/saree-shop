import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { clone as cloneSkeleton } from 'three/examples/jsm/utils/SkeletonUtils.js'
import sareeModelUrl from '../../assets/3d_models/saree_female_testing.glb?url'
import {
  applyScrollScrubbedPose,
  type SareeAnimationState,
  type SareeClipName,
} from './SareeAnimationController'

export interface SareeModelInspectInfo {
  clips: { name: string; duration: number }[]
  bones: string[]
  meshes: string[]
  materials: string[]
}

export interface SareeModelProps {
  /** 'scroll' syncs deterministically to GSAP timeline; 'interactive' plays/pauses clips */
  mode: 'scroll' | 'interactive'
  variant?: 'green' | 'red'
  scrollStateRef?: React.RefObject<SareeAnimationState>
  activeClip?: SareeClipName
  isPlaying?: boolean
  scrubTime?: number | null
  poseResetNonce?: number
  position?: [number, number, number]
  rotation?: [number, number, number]
  scale?: number
  onInspectReady?: (info: SareeModelInspectInfo) => void
  onBoneSample?: (samples: Record<string, string>) => void
}

export function SareeModel({
  mode,
  variant = 'green',
  scrollStateRef,
  activeClip = 'Idle',
  isPlaying = true,
  scrubTime = null,
  poseResetNonce = 0,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  onInspectReady,
  onBoneSample,
}: SareeModelProps) {
  const gltf = useGLTF(sareeModelUrl)
  const clonedScene = useMemo(() => cloneSkeleton(gltf.scene), [gltf.scene])
  const mixerRef = useRef<THREE.AnimationMixer | null>(null)
  const actionsRef = useRef<Partial<Record<SareeClipName, THREE.AnimationAction>>>({})
  const sampleTimerRef = useRef(0)

  // Build mixer, actions, and report skeleton/mesh/material metadata
  useEffect(() => {
    const mixer = new THREE.AnimationMixer(clonedScene)
    mixerRef.current = mixer

    const actions: Partial<Record<SareeClipName, THREE.AnimationAction>> = {}
    for (const clip of gltf.animations) {
      const name = clip.name as SareeClipName
      actions[name] = mixer.clipAction(clip)
    }
    actionsRef.current = actions

    const meshes: string[] = []
    const materials = new Set<string>()
    const bones: string[] = []

    clonedScene.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh
        mesh.castShadow = true
        mesh.receiveShadow = true
        if (mesh.name) meshes.push(mesh.name)

        const applyVariant = (mat: THREE.Material) => {
          if (variant !== 'red') return mat
          if (
            mat.name === 'Saree_Silk' ||
            mat.name === 'Blouse_Silk' ||
            mat.name === 'Saree_Pallu_Motif'
          ) {
            const clonedMat = mat.clone() as THREE.MeshStandardMaterial
            if (clonedMat.map && clonedMat.map.image) {
              const img = clonedMat.map.image as HTMLImageElement | ImageBitmap
              const w = img.width || 256
              const h = img.height || 256
              const c = document.createElement('canvas')
              c.width = w
              c.height = h
              const ctx = c.getContext('2d')
              if (ctx) {
                ctx.drawImage(img as CanvasImageSource, 0, 0, w, h)
                const imgData = ctx.getImageData(0, 0, w, h)
                const d = imgData.data
                for (let i = 0; i < d.length; i += 4) {
                  const r = d[i]
                  const g = d[i + 1]
                  const b = d[i + 2]
                  // Remap teal/emerald silk pixels to crimson red while preserving luminance
                  const lum = Math.max(r, g, b)
                  if (g > r * 1.05 || b > r * 1.05) {
                    d[i] = Math.min(255, Math.round(lum * 1.05))
                    d[i + 1] = Math.round(r * 0.45)
                    d[i + 2] = Math.round(r * 0.55)
                  }
                }
                ctx.putImageData(imgData, 0, 0)
                const tex = new THREE.CanvasTexture(c)
                tex.colorSpace = clonedMat.map.colorSpace
                tex.wrapS = clonedMat.map.wrapS
                tex.wrapT = clonedMat.map.wrapT
                tex.flipY = clonedMat.map.flipY
                tex.needsUpdate = true
                clonedMat.map = tex
              }
            }
            clonedMat.color = new THREE.Color('#ffffff')
            return clonedMat
          }
          return mat
        }

        if (Array.isArray(mesh.material)) {
          mesh.material = mesh.material.map(applyVariant)
        } else if (mesh.material) {
          mesh.material = applyVariant(mesh.material)
        }

        const matList = Array.isArray(mesh.material)
          ? mesh.material
          : [mesh.material]
        for (const m of matList) {
          if (m?.name) materials.add(m.name)
        }
      }
      if ((obj as THREE.Bone).isBone && obj.name) {
        bones.push(obj.name)
      }
    })

    onInspectReady?.({
      clips: gltf.animations.map((c) => ({
        name: c.name,
        duration: Number(c.duration.toFixed(3)),
      })),
      bones,
      meshes,
      materials: Array.from(materials),
    })

    return () => {
      mixer.stopAllAction()
      mixer.uncacheRoot(clonedScene)
      mixerRef.current = null
      actionsRef.current = {}
    }
  }, [clonedScene, gltf.animations, onInspectReady, variant])

  // Interactive clip switching
  useEffect(() => {
    if (mode !== 'interactive') return
    const mixer = mixerRef.current
    const actions = actionsRef.current
    if (!mixer) return

    for (const [name, action] of Object.entries(actions)) {
      if (!action) continue
      if (name === activeClip) {
        action.reset()
        action.enabled = true
        action.setEffectiveWeight(1)
        action.setLoop(
          name === 'StandToSit' ? THREE.LoopOnce : THREE.LoopRepeat,
          name === 'StandToSit' ? 1 : Infinity,
        )
        action.clampWhenFinished = name === 'StandToSit'
        action.paused = !isPlaying
        action.play()
      } else {
        action.stop()
      }
    }
  }, [mode, activeClip, isPlaying])

  // Manual scrub time in interactive mode
  useEffect(() => {
    if (mode !== 'interactive' || scrubTime === null) return
    const mixer = mixerRef.current
    const action = actionsRef.current[activeClip]
    if (!mixer || !action) return
    action.paused = true
    action.time = scrubTime
    mixer.update(0)
  }, [mode, activeClip, scrubTime])

  // Reset to neutral bind pose
  useEffect(() => {
    if (poseResetNonce === 0) return
    const mixer = mixerRef.current
    mixer?.stopAllAction()
    clonedScene.traverse((obj) => {
      if ((obj as THREE.SkinnedMesh).isSkinnedMesh) {
        ;(obj as THREE.SkinnedMesh).skeleton.pose()
      }
    })
  }, [poseResetNonce, clonedScene])

  useFrame((_, delta) => {
    const mixer = mixerRef.current
    if (!mixer) return

    if (mode === 'scroll' && scrollStateRef?.current) {
      applyScrollScrubbedPose(mixer, actionsRef.current, scrollStateRef.current)
    } else if (mode === 'interactive' && isPlaying && scrubTime === null) {
      mixer.update(Math.min(delta, 0.05))
    }

    if (onBoneSample) {
      sampleTimerRef.current += delta
      if (sampleTimerRef.current >= 0.12) {
        sampleTimerRef.current = 0
        const keyBones = ['Hips', 'Spine', 'UpperLeg.L', 'LowerLeg.L', 'UpperLeg.R', 'LowerLeg.R', 'Pallu.1']
        const out: Record<string, string> = {}
        clonedScene.traverse((obj) => {
          if ((obj as THREE.Bone).isBone && keyBones.includes(obj.name)) {
            out[obj.name] = `rot(${obj.rotation.x.toFixed(2)}, ${obj.rotation.y.toFixed(2)}, ${obj.rotation.z.toFixed(2)})`
          }
        })
        onBoneSample(out)
      }
    }
  })

  return (
    <group position={position} rotation={rotation} scale={scale}>
      <primitive object={clonedScene} />
    </group>
  )
}

useGLTF.preload(sareeModelUrl)
