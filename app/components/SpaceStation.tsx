'use client';

import { Suspense, useEffect, useRef, useSyncExternalStore } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Environment, Center, Stars, Sparkles, Line } from '@react-three/drei';
import * as THREE from 'three';

// ── Theme Subscription ──────────────────────────────────────────────────────

function subscribeTheme(callback: () => void) {
  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.attributeName === 'class') callback();
    }
  });
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class'],
  });
  return () => observer.disconnect();
}

function getIsDark(): boolean {
  return document.documentElement.classList.contains('dark');
}

function getServerIsDark(): boolean {
  return true;
}

// ── Distant Constellation Patterns ──────────────────────────────────────────

interface ConstellationDef {
  id: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  stars: [number, number, number][];
  edges: [number, number][];
}

const CONSTELLATIONS: ConstellationDef[] = [
  {
    // Cassiopeia (W shape) - far upper right
    id: 'cassiopeia',
    position: [22, 14, -52],
    rotation: [0.08, -0.25, 0.12],
    scale: 1.5,
    stars: [
      [-4.2, 1.1, 0],
      [-2.1, -0.9, 0.2],
      [0.0, 0.4, -0.1],
      [2.2, -1.2, 0.15],
      [4.3, 0.9, -0.1],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
    ],
  },
  {
    // Orion-inspired hourglass - far upper left
    id: 'orion',
    position: [-26, 11, -58],
    rotation: [0.05, 0.28, -0.08],
    scale: 1.45,
    stars: [
      [-2.4, 3.6, 0],
      [2.1, 3.1, 0.1],
      [-1.0, 0.1, -0.1],
      [0.0, 0.0, 0],
      [1.0, -0.1, 0.1],
      [-2.2, -3.4, 0.1],
      [2.4, -3.1, -0.1],
    ],
    edges: [
      [0, 2],
      [1, 4],
      [2, 3],
      [3, 4],
      [2, 5],
      [4, 6],
      [0, 1],
      [5, 6],
    ],
  },
  {
    // Southern Cross (Crux) - far lower right
    id: 'crux',
    position: [20, -14, -54],
    rotation: [-0.08, -0.2, 0.18],
    scale: 1.4,
    stars: [
      [0.0, 2.8, 0],
      [0.0, -2.8, 0.1],
      [-2.0, 0.4, -0.1],
      [2.1, 0.2, 0.1],
      [1.1, -1.1, 0],
    ],
    edges: [
      [0, 1],
      [2, 3],
    ],
  },
  {
    // Dipper arc - far lower left
    id: 'dipper',
    position: [-22, -13, -60],
    rotation: [-0.05, 0.22, 0.06],
    scale: 1.4,
    stars: [
      [-5.2, 1.4, 0],
      [-3.1, 1.8, 0.1],
      [-1.2, 1.1, -0.1],
      [0.6, 0.2, 0],
      [0.9, -1.7, 0.1],
      [3.3, -1.9, -0.1],
      [3.5, 0.1, 0],
    ],
    edges: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
      [6, 3],
    ],
  },
];

function DistantConstellations() {
  return (
    <group>
      {CONSTELLATIONS.map((c) => (
        <group
          key={c.id}
          position={c.position}
          rotation={c.rotation}
          scale={c.scale}
        >
          {/* Delicate faint connecting lines */}
          {c.edges.map(([a, b], idx) => (
            <Line
              key={idx}
              points={[c.stars[a], c.stars[b]]}
              color="#c9d6ea"
              lineWidth={0.75}
              transparent
              opacity={0.18}
            />
          ))}

          {/* Crisp pinpoint constellation stars */}
          {c.stars.map((pos, idx) => (
            <mesh key={idx} position={pos}>
              <sphereGeometry args={[idx % 2 === 0 ? 0.11 : 0.085, 8, 8]} />
              <meshBasicMaterial
                color={idx % 3 === 0 ? '#f7e9d4' : '#dce7f7'}
                transparent
                opacity={0.85}
              />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
}

// ── Scroll Choreography Keyframes ───────────────────────────────────────────

interface Keyframe {
  t: number;
  pos: [number, number, number];
  rot: [number, number, number];
  scale: number;
}

const KEYFRAMES: Keyframe[] = [
  { t: 0.0, pos: [2.1, 0.15, 0.0], rot: [0.22, -0.45, 0.06], scale: 0.86 },
  { t: 0.25, pos: [-1.85, -0.15, -0.5], rot: [0.42, 0.95, -0.08], scale: 0.78 },
  { t: 0.5, pos: [1.55, 0.3, -0.25], rot: [-0.12, 2.35, 0.1], scale: 0.88 },
  { t: 0.75, pos: [-1.35, 0.0, 0.35], rot: [0.28, 3.7, -0.06], scale: 0.82 },
  { t: 1.0, pos: [0.95, -0.1, -0.15], rot: [0.16, 5.05, 0.04], scale: 0.9 },
];

function sampleKeyframes(progress: number) {
  const clamped = Math.max(0, Math.min(1, progress));
  let start = KEYFRAMES[0];
  let end = KEYFRAMES[KEYFRAMES.length - 1];

  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    if (clamped >= KEYFRAMES[i].t && clamped <= KEYFRAMES[i + 1].t) {
      start = KEYFRAMES[i];
      end = KEYFRAMES[i + 1];
      break;
    }
  }

  const span = end.t - start.t || 1;
  const rawAlpha = (clamped - start.t) / span;
  const alpha = rawAlpha * rawAlpha * (3 - 2 * rawAlpha);

  return {
    x: THREE.MathUtils.lerp(start.pos[0], end.pos[0], alpha),
    y: THREE.MathUtils.lerp(start.pos[1], end.pos[1], alpha),
    z: THREE.MathUtils.lerp(start.pos[2], end.pos[2], alpha),
    rx: THREE.MathUtils.lerp(start.rot[0], end.rot[0], alpha),
    ry: THREE.MathUtils.lerp(start.rot[1], end.rot[1], alpha),
    rz: THREE.MathUtils.lerp(start.rot[2], end.rot[2], alpha),
    scale: THREE.MathUtils.lerp(start.scale, end.scale, alpha),
  };
}

// ── Deep Space Starfield & Constellations ───────────────────────────────────

function SpaceField({
  scrollRef,
  mouseRef,
}: {
  scrollRef: React.RefObject<number>;
  mouseRef: React.RefObject<{ x: number; y: number }>;
}) {
  const fieldRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!fieldRef.current) return;
    const dt = Math.min(delta, 0.05);
    const lerpFactor = 1 - Math.exp(-dt * 2.2);

    const targetRotY =
      state.clock.elapsedTime * 0.005 +
      scrollRef.current * 0.35 +
      mouseRef.current.x * 0.06;
    const targetRotX =
      scrollRef.current * 0.14 - mouseRef.current.y * 0.05;

    fieldRef.current.rotation.y = THREE.MathUtils.lerp(
      fieldRef.current.rotation.y,
      targetRotY,
      lerpFactor
    );
    fieldRef.current.rotation.x = THREE.MathUtils.lerp(
      fieldRef.current.rotation.x,
      targetRotX,
      lerpFactor
    );
  });

  return (
    <group ref={fieldRef}>
      {/* Subtle, sparse deep-space pinprick stars */}
      <Stars
        radius={115}
        depth={70}
        count={1500}
        factor={2.1}
        saturation={0.05}
        fade
        speed={0.25}
      />

      {/* Far-away constellation star patterns */}
      <DistantConstellations />

      {/* A few very faint drifting starlight specks */}
      <Sparkles
        count={40}
        scale={[30, 20, 20]}
        size={0.95}
        speed={0.1}
        opacity={0.32}
        color="#f3e7d8"
      />
    </group>
  );
}

// ── Reactive 3D Station ─────────────────────────────────────────────────────

function ReactiveStation({
  scrollRef,
  mouseRef,
}: {
  scrollRef: React.RefObject<number>;
  mouseRef: React.RefObject<{ x: number; y: number }>;
}) {
  const { scene } = useGLTF('/models/space_station_opt3.glb', '/draco/');
  const groupRef = useRef<THREE.Group>(null);
  const smoothScroll = useRef(0);
  const smoothMouse = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const lerpFactor = 1 - Math.exp(-dt * 4.5);

    smoothScroll.current = THREE.MathUtils.lerp(
      smoothScroll.current,
      scrollRef.current,
      lerpFactor
    );
    smoothMouse.current.x = THREE.MathUtils.lerp(
      smoothMouse.current.x,
      mouseRef.current.x,
      lerpFactor
    );
    smoothMouse.current.y = THREE.MathUtils.lerp(
      smoothMouse.current.y,
      mouseRef.current.y,
      lerpFactor
    );

    const target = sampleKeyframes(smoothScroll.current);
    const isCompact = state.size.width < 900;
    const xMultiplier = isCompact ? 0.35 : 1;
    const scaleMultiplier = isCompact ? 0.78 : 1;
    const idleTime = state.clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.position.x =
        target.x * xMultiplier + smoothMouse.current.x * 0.45;
      groupRef.current.position.y =
        target.y +
        Math.sin(idleTime * 0.65) * 0.14 +
        smoothMouse.current.y * 0.28;
      groupRef.current.position.z = target.z;

      groupRef.current.rotation.x =
        target.rx - smoothMouse.current.y * 0.22;
      groupRef.current.rotation.y =
        target.ry + idleTime * 0.07 + smoothMouse.current.x * 0.35;
      groupRef.current.rotation.z =
        target.rz + smoothMouse.current.x * 0.05;

      const s = target.scale * scaleMultiplier;
      groupRef.current.scale.set(s, s, s);
    }

    // Subtle camera parallax for orbital depth
    const nextCamX = THREE.MathUtils.lerp(
      state.camera.position.x,
      smoothMouse.current.x * 0.55,
      lerpFactor
    );
    const nextCamY = THREE.MathUtils.lerp(
      state.camera.position.y,
      1.1 + smoothMouse.current.y * 0.35,
      lerpFactor
    );
    state.camera.position.set(nextCamX, nextCamY, state.camera.position.z);
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <group ref={groupRef}>
      <Center>
        <primitive object={scene} />
      </Center>
    </group>
  );
}

// ── Background Canvas Component ─────────────────────────────────────────────

export default function SpaceStation() {
  const scrollRef = useRef(0);
  const mouseRef = useRef({ x: 0, y: 0 });
  const isDark = useSyncExternalStore(subscribeTheme, getIsDark, getServerIsDark);

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      scrollRef.current = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    };

    const handlePointerMove = (e: PointerEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
    >
      {/* Deep quiet dark space backdrop */}
      {isDark ? (
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 70% 55% at 72% 28%, rgba(28, 38, 56, 0.16) 0%, transparent 60%), radial-gradient(circle at 50% 50%, #07080d 0%, #030407 100%)',
          }}
        />
      ) : (
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_32%,color-mix(in_srgb,var(--accent)_10%,transparent),transparent_60%)]" />
      )}

      <Suspense fallback={null}>
        <Canvas
          camera={{ position: [0, 1.1, 8.8], fov: 42 }}
          style={{ width: '100%', height: '100%' }}
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          performance={{ min: 0.5 }}
        >
          {/* Real orbital lighting: crisp sunlight + faint cool earthshine */}
          <ambientLight
            intensity={isDark ? 0.2 : 0.78}
            color={isDark ? '#d8e0ec' : '#fffaf2'}
          />

          {/* Primary solar key light */}
          <directionalLight
            position={[9, 7, 6]}
            intensity={isDark ? 2.5 : 2.0}
            color="#fff4e0"
          />

          {/* Subtle cool earthshine rim light */}
          <directionalLight
            position={[-8, -3, -6]}
            intensity={isDark ? 0.65 : 0.75}
            color={isDark ? '#8bb0d8' : '#dce6f2'}
          />

          {/* Warm subtle bounce */}
          <pointLight
            position={[2, -6, 3]}
            intensity={isDark ? 0.3 : 0.4}
            color="#d98b62"
          />

          {isDark && <SpaceField scrollRef={scrollRef} mouseRef={mouseRef} />}

          <ReactiveStation scrollRef={scrollRef} mouseRef={mouseRef} />

          <Environment
            preset={isDark ? 'night' : 'studio'}
            environmentIntensity={isDark ? 0.3 : 0.55}
          />
        </Canvas>
      </Suspense>

      {/* Soft light-mode veil so dark typography always stays crisp over the 3D hull */}
      {!isDark && (
        <div className="absolute inset-0 bg-paper/45 pointer-events-none" />
      )}
    </div>
  );
}

useGLTF.preload('/models/space_station_opt3.glb', '/draco/');
