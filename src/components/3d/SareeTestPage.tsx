import { Suspense, useCallback, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Grid, OrbitControls } from '@react-three/drei'
import { type SareeClipName } from './SareeAnimationController'
import { SareeModel, type SareeModelInspectInfo } from './SareeModel'

const CLIP_LIST: SareeClipName[] = ['Idle', 'Walk', 'StandToSit', 'Sit']

function PerfProbe({
  onMetrics,
}: {
  onMetrics: (m: { fps: number; drawCalls: number; triangles: number }) => void
}) {
  const { gl } = useThree()
  const framesRef = useRef(0)
  const accRef = useRef(0)

  useFrame((_, delta) => {
    framesRef.current += 1
    accRef.current += delta
    if (accRef.current >= 0.5) {
      const fps = Math.round(framesRef.current / accRef.current)
      onMetrics({
        fps,
        drawCalls: gl.info.render.calls,
        triangles: gl.info.render.triangles,
      })
      framesRef.current = 0
      accRef.current = 0
    }
  })

  return null
}

export function SareeTestPage() {
  const [activeClip, setActiveClip] = useState<SareeClipName>('Idle')
  const [isPlaying, setIsPlaying] = useState(true)
  const [scrubTime, setScrubTime] = useState<number | null>(null)
  const [poseResetNonce, setPoseResetNonce] = useState(0)
  const [inspectInfo, setInspectInfo] = useState<SareeModelInspectInfo | null>(null)
  const [boneSamples, setBoneSamples] = useState<Record<string, string>>({})
  const [perf, setPerf] = useState({ fps: 0, drawCalls: 0, triangles: 0 })

  const activeDuration =
    inspectInfo?.clips.find((c) => c.name === activeClip)?.duration ?? 1.5

  const handleInspectReady = useCallback((info: SareeModelInspectInfo) => {
    setInspectInfo(info)
  }, [])

  const handleBoneSample = useCallback((samples: Record<string, string>) => {
    setBoneSamples(samples)
  }, [])

  const handleSelectClip = (clip: SareeClipName) => {
    setScrubTime(null)
    setActiveClip(clip)
    setIsPlaying(true)
  }

  const handleWalkTest = () => {
    setScrubTime(null)
    setActiveClip('Walk')
    setIsPlaying(true)
  }

  const handleSitTest = () => {
    setScrubTime(null)
    setActiveClip('StandToSit')
    setIsPlaying(true)
  }

  const handleResetPose = () => {
    setIsPlaying(false)
    setScrubTime(null)
    setPoseResetNonce((n) => n + 1)
  }

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1fr 360px',
        height: '100vh',
        background: '#160b0e',
        color: '#f8f3ec',
        fontFamily: 'system-ui, sans-serif',
      }}
    >
      {/* 3D Viewport */}
      <div style={{ position: 'relative' }}>
        <Canvas
          dpr={[1, 2]}
          shadows
          camera={{ position: [0, 1.15, 3.1], fov: 38 }}
        >
          <color attach="background" args={['#1d0f13']} />
          <ambientLight intensity={0.9} color="#fff6e6" />
          <directionalLight position={[2.5, 4.5, 3]} intensity={1.8} castShadow />
          <directionalLight position={[-2, 2, -2]} intensity={0.65} color="#ffd8b0" />
          <Grid infiniteGrid fadeDistance={12} cellColor="#4a2830" sectionColor="#7a4552" />
          <OrbitControls target={[0, 0.85, 0]} enableDamping />

          <Suspense fallback={null}>
            <SareeModel
              mode="interactive"
              activeClip={activeClip}
              isPlaying={isPlaying}
              scrubTime={scrubTime}
              poseResetNonce={poseResetNonce}
              onInspectReady={handleInspectReady}
              onBoneSample={handleBoneSample}
            />
          </Suspense>
          <PerfProbe onMetrics={setPerf} />
        </Canvas>

        <div
          style={{
            position: 'absolute',
            top: 14,
            left: 16,
            padding: '8px 14px',
            borderRadius: 10,
            background: 'rgba(18, 6, 9, 0.82)',
            border: '1px solid rgba(243, 210, 107, 0.28)',
            fontSize: 12,
          }}
        >
          <strong>NOOLAM GLB Dev Inspector</strong> · FPS: {perf.fps} · Draw Calls:{' '}
          {perf.drawCalls} · Triangles: {perf.triangles.toLocaleString()}
        </div>
      </div>

      {/* Controls & Bone Inspector */}
      <aside
        style={{
          padding: 18,
          overflowY: 'auto',
          borderLeft: '1px solid rgba(255,255,255,0.12)',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          fontSize: 13,
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ margin: 0, fontSize: 16 }}>Saree GLB Controls</h2>
          <a href="/" style={{ color: '#f3d26b', fontSize: 12 }}>
            Back to Site
          </a>
        </div>

        <div>
          <div style={{ marginBottom: 6, opacity: 0.75 }}>Quick Tests</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" onClick={handleWalkTest}>
              Walk Test
            </button>
            <button type="button" onClick={handleSitTest}>
              Sit Test
            </button>
            <button type="button" onClick={handleResetPose}>
              Reset Neutral Pose
            </button>
          </div>
        </div>

        <div>
          <div style={{ marginBottom: 6, opacity: 0.75 }}>Animation Clips</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {CLIP_LIST.map((clip) => (
              <button
                key={clip}
                type="button"
                onClick={() => handleSelectClip(clip)}
                style={{
                  padding: '6px 10px',
                  borderRadius: 6,
                  border: '1px solid rgba(255,255,255,0.2)',
                  background: activeClip === clip ? '#9e1b24' : '#2a151a',
                  color: '#fff',
                  cursor: 'pointer',
                }}
              >
                {clip}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            onClick={() => {
              setScrubTime(null)
              setIsPlaying((p) => !p)
            }}
          >
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          <input
            type="range"
            min={0}
            max={activeDuration}
            step={0.01}
            value={scrubTime ?? 0}
            onChange={(e) => {
              setIsPlaying(false)
              setScrubTime(Number(e.target.value))
            }}
            style={{ flex: 1 }}
          />
          <span>{(scrubTime ?? 0).toFixed(2)}s</span>
        </div>

        {inspectInfo && (
          <>
            <div>
              <strong>Meshes ({inspectInfo.meshes.length}):</strong>{' '}
              {inspectInfo.meshes.join(', ')}
            </div>
            <div>
              <strong>Materials ({inspectInfo.materials.length}):</strong>{' '}
              {inspectInfo.materials.join(', ')}
            </div>
            <div>
              <strong>Live Bone Transforms:</strong>
              <pre
                style={{
                  margin: '6px 0 0',
                  padding: 8,
                  background: '#11070a',
                  borderRadius: 6,
                  fontSize: 11,
                  overflowX: 'auto',
                }}
              >
                {Object.entries(boneSamples)
                  .map(([k, v]) => `${k}: ${v}`)
                  .join('\n')}
              </pre>
            </div>
            <div>
              <strong>All Skeleton Bones ({inspectInfo.bones.length}):</strong>
              <div style={{ fontSize: 11, opacity: 0.78, marginTop: 4 }}>
                {inspectInfo.bones.join(', ')}
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
