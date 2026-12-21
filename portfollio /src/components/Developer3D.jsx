import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Float, RoundedBox, Sparkles } from '@react-three/drei'
import * as THREE from 'three'
import ErrorBoundary from './ErrorBoundary'
import AvatarFallback from './AvatarFallback'
import usePrefersReducedMotion from '../hooks/usePrefersReducedMotion'

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function makeLabelTexture(label, accent) {
  const canvas = document.createElement('canvas')
  canvas.width = 256
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  ctx.clearRect(0, 0, 256, 256)
  ctx.fillStyle = '#140c24'
  roundRect(ctx, 18, 18, 220, 220, 42)
  ctx.fill()
  ctx.strokeStyle = accent
  ctx.lineWidth = 10
  roundRect(ctx, 18, 18, 220, 220, 42)
  ctx.stroke()
  ctx.fillStyle = '#ffffff'
  ctx.font = '700 50px Manrope, sans-serif'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(label, 128, 132)
  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.SRGBColorSpace
  return texture
}

function MonitorScreen({ reduced }) {
  const canvas = useMemo(() => {
    const node = document.createElement('canvas')
    node.width = 640
    node.height = 400
    return node
  }, [])

  const texture = useMemo(() => {
    const next = new THREE.CanvasTexture(canvas)
    next.colorSpace = THREE.SRGBColorSpace
    return next
  }, [canvas])
  const textureRef = useRef(null)

  useEffect(() => {
    textureRef.current = texture
    return () => {
      texture.dispose()
      textureRef.current = null
    }
  }, [texture])

  useFrame(({ clock }) => {
    const ctx = canvas.getContext('2d')
    const t = reduced ? 0 : clock.elapsedTime
    ctx.fillStyle = '#0b0816'
    ctx.fillRect(0, 0, 640, 400)
    ctx.fillStyle = '#1b1230'
    ctx.fillRect(0, 0, 640, 36)
    ;['#9B5CFF', '#C084FC', '#ffffff'].forEach((color, index) => {
      ctx.fillStyle = color
      ctx.beginPath()
      ctx.arc(22 + index * 18, 18, 5, 0, Math.PI * 2)
      ctx.fill()
    })
    ctx.fillStyle = '#A1A1AA'
    ctx.font = '500 14px Manrope, sans-serif'
    ctx.fillText('kuldeep.dev  —  portfolio.jsx', 86, 23)

    const lines = [
      ['#C084FC', 'const kuldeep = {'],
      ['#ffffff', '  name: "Kuldeep Singh",'],
      ['#A1A1AA', '  role: "Frontend Developer",'],
      ['#9B5CFF', '  stack: ["React", "Tailwind"],'],
      ['#C084FC', '}'],
      ['#ffffff', ''],
      ['#C084FC', 'function Hero() {'],
      ['#ffffff', '  return <Experience glow />'],
      ['#C084FC', '}'],
    ]

    const offset = reduced ? 0 : (t * 16) % 18
    lines.forEach((line, index) => {
      ctx.fillStyle = line[0]
      ctx.font = '500 20px ui-monospace, SFMono-Regular, monospace'
      ctx.fillText(line[1], 28, 78 + index * 30 - offset)
    })

    ctx.fillStyle = `rgba(155, 92, 255, ${0.45 + Math.sin(t * 3) * 0.2})`
    ctx.fillRect(28, 368, 24 + ((t * 46) % 120), 5)
    if (textureRef.current) textureRef.current.needsUpdate = true
  })

  return (
    <mesh position={[0, 0.02, 0.036]}>
      <planeGeometry args={[1.28, 0.78]} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  )
}

function TechBadge({ label, accent, position, reduced }) {
  const texture = useMemo(() => makeLabelTexture(label, accent), [label, accent])
  useEffect(() => () => texture.dispose(), [texture])

  const badge = (
    <group position={position}>
      <RoundedBox args={[0.34, 0.34, 0.05]} radius={0.05} smoothness={4}>
        <meshStandardMaterial
          map={texture}
          roughness={0.28}
          metalness={0.25}
          emissive={accent}
          emissiveIntensity={0.16}
        />
      </RoundedBox>
    </group>
  )

  if (reduced) return badge

  return (
    <Float speed={0.9} rotationIntensity={0.12} floatIntensity={0.28}>
      {badge}
    </Float>
  )
}

function Workstation({ reduced }) {
  return (
    <group position={[0.22, -0.18, 0.02]} rotation={[0, -0.28, 0]}>
      <RoundedBox args={[1.85, 0.06, 0.82]} radius={0.02} position={[0, 0, 0]}>
        <meshStandardMaterial color="#171427" roughness={0.35} metalness={0.4} />
      </RoundedBox>
      <mesh position={[0, -0.01, 0.4]}>
        <boxGeometry args={[1.85, 0.015, 0.03]} />
        <meshStandardMaterial color="#9B5CFF" emissive="#9B5CFF" emissiveIntensity={1.4} />
      </mesh>
      {[-0.78, 0.78].map((x) => (
        <mesh key={x} position={[x, -0.28, 0]}>
          <boxGeometry args={[0.06, 0.5, 0.06]} />
          <meshStandardMaterial color="#221c33" metalness={0.45} roughness={0.3} />
        </mesh>
      ))}

      <group position={[0.18, 0.04, -0.12]}>
        <mesh position={[0, 0.16, 0]}>
          <cylinderGeometry args={[0.035, 0.05, 0.28, 16]} />
          <meshStandardMaterial color="#2a2340" metalness={0.55} roughness={0.25} />
        </mesh>
        <RoundedBox args={[1.4, 0.86, 0.05]} radius={0.03} position={[0, 0.68, 0.02]}>
          <meshStandardMaterial color="#0d0b16" metalness={0.5} roughness={0.22} />
        </RoundedBox>
        <group position={[0, 0.68, 0.02]}>
          <MonitorScreen reduced={reduced} />
        </group>
        <pointLight position={[0, 0.68, 0.45]} color="#b57cff" intensity={2.2} distance={2.6} />
      </group>

      <RoundedBox args={[0.7, 0.025, 0.24]} radius={0.01} position={[-0.12, 0.04, 0.24]}>
        <meshStandardMaterial color="#211c31" roughness={0.4} />
      </RoundedBox>
      <mesh position={[0.46, 0.045, 0.26]}>
        <boxGeometry args={[0.11, 0.02, 0.16]} />
        <meshStandardMaterial color="#2d1d4d" emissive="#9B5CFF" emissiveIntensity={0.35} />
      </mesh>
    </group>
  )
}

function Character({ reduced }) {
  const arm = useRef(null)

  useFrame(({ clock }) => {
    if (reduced || !arm.current) return
    arm.current.rotation.x = -0.95 + Math.sin(clock.elapsedTime * 5.5) * 0.035
  })

  return (
    <group position={[-0.5, -0.22, 0.4]} rotation={[0, 0.38, 0]}>
      <mesh position={[0, -0.42, -0.12]}>
        <cylinderGeometry args={[0.05, 0.05, 0.38, 12]} />
        <meshStandardMaterial color="#3a2468" metalness={0.4} />
      </mesh>
      <RoundedBox args={[0.52, 0.07, 0.46]} radius={0.03} position={[0, -0.2, -0.1]}>
        <meshStandardMaterial color="#1c1730" roughness={0.45} />
      </RoundedBox>
      <RoundedBox args={[0.52, 0.5, 0.07]} radius={0.03} position={[0, 0.08, -0.32]}>
        <meshStandardMaterial color="#221b38" roughness={0.45} />
      </RoundedBox>

      <mesh position={[0, -0.08, 0.02]}>
        <boxGeometry args={[0.34, 0.14, 0.26]} />
        <meshStandardMaterial color="#3a2468" roughness={0.5} />
      </mesh>
      <mesh position={[-0.1, -0.28, 0.18]} rotation={[1.2, 0, 0]}>
        <capsuleGeometry args={[0.06, 0.24, 6, 12]} />
        <meshStandardMaterial color="#2c1d4d" />
      </mesh>
      <mesh position={[0.1, -0.28, 0.18]} rotation={[1.2, 0, 0]}>
        <capsuleGeometry args={[0.06, 0.24, 6, 12]} />
        <meshStandardMaterial color="#2c1d4d" />
      </mesh>

      <mesh position={[0, 0.28, 0.02]} rotation={[0.16, 0, 0]}>
        <capsuleGeometry args={[0.18, 0.32, 8, 16]} />
        <meshStandardMaterial color="#4a2d86" roughness={0.42} />
      </mesh>
      <mesh position={[0, 0.4, 0.14]}>
        <boxGeometry args={[0.24, 0.07, 0.06]} />
        <meshStandardMaterial color="#9B5CFF" emissive="#9B5CFF" emissiveIntensity={0.55} />
      </mesh>

      <mesh ref={arm} position={[0.2, 0.2, 0.16]} rotation={[-0.95, 0.1, -0.4]}>
        <capsuleGeometry args={[0.048, 0.28, 6, 12]} />
        <meshStandardMaterial color="#4a2d86" />
      </mesh>
      <mesh position={[-0.2, 0.2, 0.14]} rotation={[-0.82, -0.08, 0.38]}>
        <capsuleGeometry args={[0.048, 0.28, 6, 12]} />
        <meshStandardMaterial color="#4a2d86" />
      </mesh>
      <mesh position={[0.28, 0.02, 0.3]}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshStandardMaterial color="#e0b899" />
      </mesh>
      <mesh position={[-0.26, 0.03, 0.28]}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshStandardMaterial color="#e0b899" />
      </mesh>

      <mesh position={[0, 0.64, 0.08]}>
        <sphereGeometry args={[0.155, 32, 32]} />
        <meshStandardMaterial color="#e0b899" roughness={0.42} />
      </mesh>
      <mesh position={[0, 0.73, 0.04]}>
        <sphereGeometry args={[0.16, 24, 24, 0, Math.PI * 2, 0, Math.PI / 1.65]} />
        <meshStandardMaterial color="#161022" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.64, 0.21]}>
        <boxGeometry args={[0.22, 0.055, 0.03]} />
        <meshStandardMaterial
          color="#120b1d"
          emissive="#9B5CFF"
          emissiveIntensity={0.85}
          metalness={0.35}
          roughness={0.18}
        />
      </mesh>

      <mesh position={[-0.16, 0.64, 0.06]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.07, 0.018, 10, 20]} />
        <meshStandardMaterial color="#1a1328" metalness={0.4} />
      </mesh>
      <mesh position={[0.16, 0.64, 0.06]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.07, 0.018, 10, 20]} />
        <meshStandardMaterial color="#1a1328" metalness={0.4} />
      </mesh>
      <mesh position={[0, 0.78, 0.04]} rotation={[0.2, 0, 0]}>
        <torusGeometry args={[0.17, 0.016, 10, 24, Math.PI]} />
        <meshStandardMaterial color="#9B5CFF" emissive="#9B5CFF" emissiveIntensity={0.4} />
      </mesh>
    </group>
  )
}

function FitCamera() {
  const { camera, size } = useThree()

  useFrame(() => {
    const aspect = size.width / Math.max(size.height, 1)
    const distance =
      size.width < 480
        ? aspect < 0.85
          ? 7.12
          : 6.98
        : aspect < 0.72
          ? 7.55
          : aspect < 0.9
            ? 7.22
            : aspect < 1.15
              ? 6.78
              : 6.42
    camera.position.set(0.18, 0.42, distance)
    camera.lookAt(0.02, -0.02, 0)
    camera.updateProjectionMatrix()
  })

  return null
}

function Scene({ reduced }) {
  const group = useRef(null)
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (event) => {
      mouse.current.x = (event.clientX / window.innerWidth) * 2 - 1
      mouse.current.y = (event.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useFrame((state) => {
    if (!group.current) return
    const idle = reduced ? 0 : Math.sin(state.clock.elapsedTime * 0.55) * 0.035
    const targetY = reduced ? -0.12 : -0.12 + mouse.current.x * 0.12
    const targetX = reduced ? 0.01 : 0.01 + mouse.current.y * 0.05
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetY, 0.045)
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetX, 0.045)
    group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, idle, 0.06)
  })

  return (
    <>
      <FitCamera />
      <ambientLight intensity={0.72} />
      <directionalLight position={[3.2, 4.2, 3.4]} intensity={1.55} color="#f6eeff" />
      <pointLight position={[-2.2, 1.5, 1.6]} intensity={10} color="#9B5CFF" distance={8} />
      <pointLight position={[2.4, 0.8, 1.2]} intensity={5} color="#C084FC" distance={7} />
      <spotLight position={[0.4, 3.6, 2.4]} intensity={14} angle={0.5} penumbra={0.7} color="#d2b4ff" />

      <group ref={group} scale={1.06}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.78, 0]}>
          <circleGeometry args={[1.72, 64]} />
          <meshStandardMaterial
            color="#120f1c"
            roughness={0.82}
            metalness={0.18}
            transparent
            opacity={0.18}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.772, 0]}>
          <ringGeometry args={[1.38, 1.46, 64]} />
          <meshBasicMaterial color="#9B5CFF" transparent opacity={0.78} />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.77, 0]}>
          <ringGeometry args={[1.56, 1.6, 64]} />
          <meshBasicMaterial color="#C084FC" transparent opacity={0.32} />
        </mesh>

        <Workstation reduced={reduced} />
        <Character reduced={reduced} />

        <TechBadge label="HTML" accent="#FF6B4A" position={[-0.86, 0.68, 0.46]} reduced={reduced} />
        <TechBadge label="CSS" accent="#4DB7F0" position={[0.84, 0.7, 0.16]} reduced={reduced} />
        <TechBadge label="JS" accent="#F7DF1E" position={[-0.78, 0.08, 0.7]} reduced={reduced} />
        <TechBadge label="React" accent="#61DAFB" position={[0.8, 0.12, 0.6]} reduced={reduced} />

        {!reduced ? (
          <Sparkles count={14} scale={[2.8, 1.8, 1.8]} size={1.6} speed={0.22} color="#C084FC" />
        ) : null}
      </group>

      <ContactShadows position={[0, -0.8, 0]} opacity={0.22} scale={5.2} blur={2.8} far={2.4} />
    </>
  )
}

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
  } catch {
    return false
  }
}

export default function Developer3D() {
  const reduced = usePrefersReducedMotion()
  const [webgl] = useState(() => (typeof window === 'undefined' ? true : supportsWebGL()))
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768

  if (!webgl) return <AvatarFallback />

  return (
    <ErrorBoundary fallback={<AvatarFallback />}>
      <div className="hero-canvas relative h-full w-full">
        <Canvas
          dpr={isMobile ? [1, 1.25] : [1, 1.7]}
          camera={{ position: [1.35, 0.62, 4.7], fov: 36 }}
          gl={{
            antialias: !isMobile,
            alpha: true,
            premultipliedAlpha: false,
            powerPreference: 'high-performance',
          }}
          onCreated={({ gl, scene }) => {
            gl.setClearColor(0x000000, 0)
            scene.background = null
          }}
        >
          <Suspense fallback={null}>
            <Scene reduced={reduced} />
          </Suspense>
        </Canvas>
      </div>
    </ErrorBoundary>
  )
}
