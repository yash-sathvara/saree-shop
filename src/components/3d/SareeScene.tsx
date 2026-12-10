import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { type SareeAnimationState } from './SareeAnimationController'
import { SareeModel } from './SareeModel'

interface SareeSceneProps {
  scrollStateRef: React.RefObject<SareeAnimationState>
  variant?: 'green' | 'red'
  /** Inward turn in radians so the model faces slightly toward the center lounge table */
  yaw?: number
}

export function SareeScene({
  scrollStateRef,
  variant = 'green',
  yaw = -0.34,
}: SareeSceneProps) {
  return (
    <div className="noolam-model-canvas-wrap">
      <Canvas
        dpr={[1, 2]}
        shadows
        camera={{ position: [0, 0.05, 3.05], fov: 36, near: 0.1, far: 25 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={1.0} color="#fff6e6" />
        <directionalLight
          position={[2.4, 4.2, 3.2]}
          intensity={1.95}
          color="#ffe9c2"
          castShadow
        />
        <directionalLight
          position={[-2.2, 2.0, 1.5]}
          intensity={0.85}
          color="#ffd8b0"
        />
        <hemisphereLight args={['#ffe8bd', '#3b1510', 0.6]} />

        <Suspense fallback={null}>
          {/* Shift model down by half its 1.62m height so head-to-toe fits cleanly inside canvas */}
          <SareeModel
            mode="scroll"
            variant={variant}
            scrollStateRef={scrollStateRef}
            position={[0, -0.84, 0]}
            rotation={[0, yaw, 0]}
            scale={1}
          />
        </Suspense>
      </Canvas>
    </div>
  )
}
