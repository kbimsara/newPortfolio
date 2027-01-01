'use client';

import {
  Component,
  ReactNode,
  Suspense,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useGLTF, Environment, Lightformer, Center, Stars, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// ── Error Boundary ──────────────────────────────────────────────────────────

class CanvasErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

// ── Theme & Device Helpers ──────────────────────────────────────────────────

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

function detectMobileViewport(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia(
    '(max-width: 767px), (hover: none) and (pointer: coarse)'
  ).matches;
}

// ── Mobile Frame Rate Throttler ─────────────────────────────────────────────

function MobileFrameDriver({ active, fps }: { active: boolean; fps: number }) {
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    if (!active) return;

    let rafId = 0;
    let lastTime = 0;
    const minInterval = 1000 / fps;

    const tick = (now: number) => {
      if (now - lastTime >= minInterval) {
        lastTime = now;
        invalidate();
      }
      rafId = requestAnimationFrame(tick);
    };

    invalidate();
    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [active, fps, invalidate]);

  return null;
}

// ── Distant Constellation Patterns (Batched to 2 Draw Calls) ────────────────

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
  const { lineGeo, starGeo } = useMemo(() => {
    const linePositions: number[] = [];
    const starPositions: number[] = [];
    const matrix = new THREE.Matrix4();
    const euler = new THREE.Euler();
    const quat = new THREE.Quaternion();
    const posVec = new THREE.Vector3();
    const scaleVec = new THREE.Vector3();
    const v = new THREE.Vector3();

    for (const c of CONSTELLATIONS) {
      euler.set(c.rotation[0], c.rotation[1], c.rotation[2]);
      quat.setFromEuler(euler);
      posVec.set(c.position[0], c.position[1], c.position[2]);
      scaleVec.set(c.scale, c.scale, c.scale);
      matrix.compose(posVec, quat, scaleVec);

      const transformedStars = c.stars.map(([x, y, z]) => {
        v.set(x, y, z).applyMatrix4(matrix);
        starPositions.push(v.x, v.y, v.z);
        return [v.x, v.y, v.z] as [number, number, number];
      });

      for (const [a, b] of c.edges) {
        const pa = transformedStars[a];
        const pb = transformedStars[b];
        linePositions.push(pa[0], pa[1], pa[2], pb[0], pb[1], pb[2]);
      }
    }

    const lg = new THREE.BufferGeometry();
    lg.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));

    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.Float32BufferAttribute(starPositions, 3));

    return { lineGeo: lg, starGeo: sg };
  }, []);

  useEffect(() => {
    return () => {
      lineGeo.dispose();
      starGeo.dispose();
    };
  }, [lineGeo, starGeo]);

  return (
    <group>
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial color="#c9d6ea" transparent opacity={0.18} />
      </lineSegments>
      <points geometry={starGeo}>
        <pointsMaterial
          color="#e8eef9"
          size={0.34}
          sizeAttenuation
          transparent
          opacity={0.85}
        />
      </points>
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
  { t: 0.0, pos: [1.45, 0.05, 0.0], rot: [0.22, -0.45, 0.06], scale: 0.8 },
  { t: 0.25, pos: [-1.55, -0.15, -0.4], rot: [0.42, 0.95, -0.08], scale: 0.76 },
  { t: 0.5, pos: [1.35, 0.2, -0.25], rot: [-0.12, 2.35, 0.1], scale: 0.82 },
  { t: 0.75, pos: [-1.25, 0.0, 0.25], rot: [0.28, 3.7, -0.06], scale: 0.78 },
  { t: 1.0, pos: [0.85, -0.1, -0.15], rot: [0.16, 5.05, 0.04], scale: 0.84 },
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
  isMobile,
  reducedMotion,
}: {
  scrollRef: React.RefObject<number>;
  mouseRef: React.RefObject<{ x: number; y: number }>;
  isMobile: boolean;
  reducedMotion: boolean;
}) {
  const fieldRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (!fieldRef.current) return;
    const dt = Math.min(delta, 0.05);
    const lerpFactor = 1 - Math.exp(-dt * 1.3);
    const motionScale = reducedMotion ? 0.35 : 1;

    const targetRotY =
      state.clock.elapsedTime * 0.005 * motionScale +
      scrollRef.current * 0.35 +
      mouseRef.current.x * 0.06 * motionScale;
    const targetRotX =
      scrollRef.current * 0.14 - mouseRef.current.y * 0.05 * motionScale;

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
      <Stars
        radius={115}
        depth={70}
        count={isMobile ? 450 : 1500}
        factor={2.1}
        saturation={0.05}
        fade
        speed={reducedMotion ? 0.08 : 0.25}
      />

      <DistantConstellations />

      {!isMobile && (
        <Sparkles
          count={40}
          scale={[30, 20, 20]}
          size={0.95}
          speed={reducedMotion ? 0.04 : 0.1}
          opacity={0.32}
          color="#f3e7d8"
        />
      )}
    </group>
  );
}

// ── Reactive 3D Station ─────────────────────────────────────────────────────

function ReactiveStation({
  scrollRef,
  mouseRef,
  reducedMotion,
}: {
  scrollRef: React.RefObject<number>;
  mouseRef: React.RefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
}) {
  const { scene } = useGLTF('/models/space_station_opt3.glb', '/draco/');
  const groupRef = useRef<THREE.Group>(null);
  const smoothScroll = useRef(0);
  const smoothMouse = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const scrollLerp = 1 - Math.exp(-dt * 1.8);
    const lerpFactor = 1 - Math.exp(-dt * 3.0);
    const parallaxScale = reducedMotion ? 0.35 : 1;
    const idleSpinSpeed = reducedMotion ? 0.025 : 0.07;
    const idleBobAmplitude = reducedMotion ? 0 : 0.14;

    smoothScroll.current = THREE.MathUtils.lerp(
      smoothScroll.current,
      scrollRef.current,
      scrollLerp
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
    const xMultiplier = isCompact ? 0.2 : 1;
    const scaleMultiplier = isCompact ? 0.68 : 1;
    const idleTime = state.clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.position.x =
        target.x * xMultiplier + smoothMouse.current.x * 0.45 * parallaxScale;
      groupRef.current.position.y =
        target.y +
        Math.sin(idleTime * 0.65) * idleBobAmplitude +
        smoothMouse.current.y * 0.28 * parallaxScale;
      groupRef.current.position.z = target.z;

      groupRef.current.rotation.x =
        target.rx - smoothMouse.current.y * 0.22 * parallaxScale;
      groupRef.current.rotation.y =
        target.ry +
        idleTime * idleSpinSpeed +
        smoothMouse.current.x * 0.35 * parallaxScale;
      groupRef.current.rotation.z =
        target.rz + smoothMouse.current.x * 0.05 * parallaxScale;

      const s = target.scale * scaleMultiplier;
      groupRef.current.scale.set(s, s, s);
    }

    // Subtle camera parallax for orbital depth
    const nextCamX = THREE.MathUtils.lerp(
      state.camera.position.x,
      smoothMouse.current.x * 0.55 * parallaxScale,
      lerpFactor
    );
    const nextCamY = THREE.MathUtils.lerp(
      state.camera.position.y,
      1.1 + smoothMouse.current.y * 0.35 * parallaxScale,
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

// ── Procedural Studio/Night Environment (Zero External CDN Fetch) ───────────

function OrbitalEnvironment({ isDark }: { isDark: boolean }) {
  return (
    <Environment resolution={64} environmentIntensity={isDark ? 0.35 : 0.55}>
      <Lightformer
        form="rect"
        intensity={isDark ? 2.2 : 2.8}
        color="#fff4e0"
        position={[9, 7, 6]}
        scale={[10, 6, 1]}
        target={[0, 0, 0]}
      />
      <Lightformer
        form="rect"
        intensity={isDark ? 0.75 : 1.1}
        color={isDark ? '#8bb0d8' : '#dce6f2'}
        position={[-8, -3, -6]}
        scale={[12, 8, 1]}
        target={[0, 0, 0]}
      />
      <Lightformer
        form="ring"
        intensity={isDark ? 0.45 : 0.9}
        color={isDark ? '#d98b62' : '#fffaf2'}
        position={[0, 8, -4]}
        scale={8}
        target={[0, 0, 0]}
      />
    </Environment>
  );
}

// ── Background Canvas Component ─────────────────────────────────────────────

export default function SpaceStation({
  reducedMotion = false,
  onReady,
}: {
  reducedMotion?: boolean;
  onReady?: () => void;
}) {
  const scrollRef = useRef(0);
  const maxScrollRef = useRef(1);
  const mouseRef = useRef({ x: 0, y: 0 });
  const isDark = useSyncExternalStore(subscribeTheme, getIsDark, getServerIsDark);
  const [isMobile] = useState(detectMobileViewport);
  const [isSoftwareRenderer, setIsSoftwareRenderer] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const updateMaxScroll = () => {
      maxScrollRef.current = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollRef.current = window.scrollY / maxScrollRef.current;
    };

    const updateScroll = () => {
      scrollRef.current = window.scrollY / maxScrollRef.current;
    };

    const handlePointerMove = (e: PointerEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    const handleVisibility = () => {
      setIsTabVisible(!document.hidden);
    };

    updateMaxScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateMaxScroll, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    let resizeObserver: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(updateMaxScroll);
      resizeObserver.observe(document.documentElement);
    }

    if (!isMobile) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
    }

    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateMaxScroll);
      document.removeEventListener('visibilitychange', handleVisibility);
      resizeObserver?.disconnect();
      if (!isMobile) {
        window.removeEventListener('pointermove', handlePointerMove);
      }
    };
  }, [isMobile]);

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

      {!contextLost && (
        <CanvasErrorBoundary>
          <Canvas
            frameloop={
              !isTabVisible ? 'never' : isMobile || isSoftwareRenderer ? 'demand' : 'always'
            }
            camera={{ position: [0, 1.1, 8.8], fov: 42 }}
            style={{ width: '100%', height: '100%' }}
            dpr={isMobile ? 1 : [1, 1.5]}
            gl={{
              alpha: true,
              antialias: !isMobile,
              powerPreference: isMobile ? 'default' : 'high-performance',
            }}
            performance={{ min: 0.5 }}
            onCreated={({ gl }) => {
              const ctx = gl.getContext();
              const debugInfo = ctx.getExtension('WEBGL_debug_renderer_info');
              if (debugInfo) {
                const renderer = String(
                  ctx.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) || ''
                ).toLowerCase();
                if (
                  renderer.includes('swiftshader') ||
                  renderer.includes('llvmpipe') ||
                  renderer.includes('software') ||
                  renderer.includes('mesa offscreen')
                ) {
                  setIsSoftwareRenderer(true);
                }
              }
              onReady?.();
              gl.domElement.addEventListener('webglcontextlost', (e) => {
                e.preventDefault();
                setContextLost(true);
              });
            }}
          >
            {(isMobile || isSoftwareRenderer) && (
              <MobileFrameDriver
                active={isTabVisible}
                fps={isSoftwareRenderer ? 15 : reducedMotion ? 20 : 30}
              />
            )}

            {/* Real orbital lighting: crisp sunlight + faint cool earthshine */}
            <ambientLight
              intensity={isDark ? (isMobile ? 0.35 : 0.2) : isMobile ? 0.95 : 0.78}
              color={isDark ? '#d8e0ec' : '#fffaf2'}
            />

            {isMobile && (
              <hemisphereLight
                args={[
                  isDark ? '#8bb0d8' : '#fffaf2',
                  isDark ? '#1a2030' : '#d9cfc0',
                  isDark ? 0.45 : 0.65,
                ]}
              />
            )}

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
            {!isMobile && (
              <pointLight
                position={[2, -6, 3]}
                intensity={isDark ? 0.3 : 0.4}
                color="#d98b62"
              />
            )}

            {isDark && (
              <SpaceField
                scrollRef={scrollRef}
                mouseRef={mouseRef}
                isMobile={isMobile}
                reducedMotion={reducedMotion}
              />
            )}

            <Suspense fallback={null}>
              <ReactiveStation
                scrollRef={scrollRef}
                mouseRef={mouseRef}
                reducedMotion={reducedMotion}
              />
            </Suspense>

            {!isMobile && <OrbitalEnvironment isDark={isDark} />}
          </Canvas>
        </CanvasErrorBoundary>
      )}

      {/* Soft light-mode veil so dark typography always stays crisp over the 3D hull */}
      {!isDark && (
        <div className="absolute inset-0 bg-paper/45 pointer-events-none" />
      )}
    </div>
  );
}
