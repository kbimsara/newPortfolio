'use client';

import { Suspense, useEffect, useRef, useSyncExternalStore } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, Environment, Center } from '@react-three/drei';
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
  // Smoothstep easing between keyframes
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

    // Subtle camera parallax for depth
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
      {/* Subtle warm ambient atmosphere behind the 3D object */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_32%,color-mix(in_srgb,var(--accent)_11%,transparent),transparent_60%),radial-gradient(ellipse_at_24%_78%,color-mix(in_srgb,var(--ink)_6%,transparent),transparent_55%)]" />

      <Suspense fallback={null}>
        <Canvas
          camera={{ position: [0, 1.1, 8.8], fov: 42 }}
          style={{ width: '100%', height: '100%' }}
          dpr={[1, 1.5]}
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          performance={{ min: 0.5 }}
        >
          <ambientLight
            intensity={isDark ? 0.5 : 0.8}
            color={isDark ? '#ebe3d8' : '#fffaf2'}
          />

          {/* Warm studio key light */}
          <directionalLight
            position={[6, 8, 6]}
            intensity={isDark ? 1.85 : 2.0}
            color="#fff2df"
          />

          {/* Soft architectural rim light */}
          <directionalLight
            position={[-6, 3, -5]}
            intensity={isDark ? 0.95 : 0.75}
            color={isDark ? '#c4d4e6' : '#dce6f2'}
          />

          {/* Warm terracotta under-fill */}
          <pointLight
            position={[0, -5, 3]}
            intensity={isDark ? 0.65 : 0.4}
            color="#e08b60"
          />

          <ReactiveStation scrollRef={scrollRef} mouseRef={mouseRef} />

          <Environment
            preset={isDark ? 'city' : 'studio'}
            environmentIntensity={isDark ? 0.45 : 0.55}
          />
        </Canvas>
      </Suspense>
    </div>
  );
}

useGLTF.preload('/models/space_station_opt3.glb', '/draco/');
