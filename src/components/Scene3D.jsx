import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, Stars, Trail } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Creates a smooth 3D heart geometry using Bezier curves.
 */
function createHeartGeometry() {
  const shape = new THREE.Shape();
  const x = 0;
  const y = 0;
  shape.moveTo(x, y + 0.35);
  shape.bezierCurveTo(x, y + 0.35, x - 0.08, y, x - 0.5, y);
  shape.bezierCurveTo(x - 1.1, y, x - 1.1, y + 0.72, x - 1.1, y + 0.72);
  shape.bezierCurveTo(x - 1.1, y + 1.1, x - 0.7, y + 1.54, x, y + 1.9);
  shape.bezierCurveTo(x + 0.7, y + 1.54, x + 1.1, y + 1.1, x + 1.1, y + 0.72);
  shape.bezierCurveTo(x + 1.1, y + 0.72, x + 1.1, y, x + 0.5, y);
  shape.bezierCurveTo(x + 0.2, y, x, y + 0.35, x, y + 0.35);

  const extrudeSettings = {
    depth: 0.34,
    bevelEnabled: true,
    bevelSegments: 10,
    steps: 2,
    bevelSize: 0.14,
    bevelThickness: 0.16,
  };

  const geom = new THREE.ExtrudeGeometry(shape, extrudeSettings);
  geom.center();
  geom.rotateZ(Math.PI);
  return geom;
}

/**
 * Creates a 5-pointed 3D doodle star geometry.
 */
function createStarGeometry(outerR = 0.22, innerR = 0.09, points = 5) {
  const shape = new THREE.Shape();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / points - Math.PI / 2;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) shape.moveTo(px, py);
    else shape.lineTo(px, py);
  }
  shape.closePath();
  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: 0.06,
    bevelEnabled: true,
    bevelSegments: 3,
    bevelSize: 0.02,
    bevelThickness: 0.02,
  });
  geom.center();
  return geom;
}

/**
 * 3D Jasmine (Mulla) Flower with 6 delicate petals & glowing golden center.
 */
function JasmineFlower({ position = [0, 0, 0], scale = 1, speed = 1 }) {
  const groupRef = useRef();

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime * speed;
    groupRef.current.rotation.z = t * 0.35;
    groupRef.current.rotation.x = Math.sin(t * 0.5) * 0.25;
    groupRef.current.rotation.y = Math.cos(t * 0.4) * 0.25;
  });

  const petals = useMemo(() => [0, 1, 2, 3, 4, 5], []);

  return (
    <Float speed={1.8 * speed} rotationIntensity={0.6} floatIntensity={0.8}>
      <group ref={groupRef} position={position} scale={scale}>
        {petals.map((i) => {
          const angle = (i / 6) * Math.PI * 2;
          return (
            <group key={i} rotation={[0, 0, angle]}>
              <mesh position={[0, 0.24, 0]} scale={[0.42, 0.85, 0.22]}>
                <sphereGeometry args={[0.28, 16, 16]} />
                <meshPhysicalMaterial
                  color="#fefce8"
                  emissive="#fef08a"
                  emissiveIntensity={0.18}
                  roughness={0.25}
                  clearcoat={0.6}
                />
              </mesh>
            </group>
          );
        })}
        <mesh>
          <sphereGeometry args={[0.11, 16, 16]} />
          <meshStandardMaterial
            color="#fbbf24"
            emissive="#f59e0b"
            emissiveIntensity={0.9}
          />
        </mesh>
      </group>
    </Float>
  );
}

/**
 * Glowing 3D Origami Paper Plane orbiting in the background.
 */
function PaperPlane({ radius = 4.2, speed = 0.35, yOffset = 0.5 }) {
  const ref = useRef();

  const geometry = useMemo(() => {
    const geom = new THREE.BufferGeometry();
    const vertices = new Float32Array([
      0, 0, 0.45,     -0.28, 0.08, -0.3,   0, 0.02, -0.2,
      0, 0, 0.45,      0, 0.02, -0.2,      0.28, 0.08, -0.3,
      0, 0, 0.45,      0, 0.02, -0.2,      0, -0.14, -0.25,
    ]);
    geom.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
    geom.computeVertexNormals();
    return geom;
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed;
    ref.current.position.x = Math.cos(t) * radius;
    ref.current.position.z = Math.sin(t) * radius - 1.5;
    ref.current.position.y = yOffset + Math.sin(t * 2.1) * 0.55;
    ref.current.rotation.y = -t;
    ref.current.rotation.z = Math.sin(t * 2) * 0.25;
  });

  return (
    <Trail width={0.22} length={8} color="#fda4af" attenuation={(t) => t * t}>
      <mesh ref={ref} geometry={geometry} scale={1.15}>
        <meshStandardMaterial
          color="#fff1f2"
          emissive="#fda4af"
          emissiveIntensity={0.45}
          side={THREE.DoubleSide}
          roughness={0.3}
        />
      </mesh>
    </Trail>
  );
}

/**
 * Main interactive 3D centerpiece: iridescent crystal heart + golden rings + jasmine blossoms + doodle stars.
 */
function HeartConstellation({ audioEnergyRef, scrollProgressRef, hugPulseRef }) {
  const groupRef = useRef();
  const heartRef = useRef();
  const ring1Ref = useRef();
  const ring2Ref = useRef();

  const heartGeometry = useMemo(() => createHeartGeometry(), []);
  const starGeometry = useMemo(() => createStarGeometry(), []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const energy = audioEnergyRef?.current || 0;
    const scroll = scrollProgressRef?.current || 0;
    const hug = hugPulseRef?.current || 0;
    const isMobile = state.size.width < 640;

    if (hugPulseRef && hugPulseRef.current > 0) {
      hugPulseRef.current = Math.max(0, hugPulseRef.current - delta * 1.6);
    }

    if (groupRef.current) {
      // Center and scale slightly smaller on mobile portrait screens so the heart stays in frame
      const baseX = isMobile ? 0 : THREE.MathUtils.lerp(1.4, -1.6, Math.min(scroll * 1.4, 1));
      const baseY = isMobile ? THREE.MathUtils.lerp(1.15, -0.2, scroll) : THREE.MathUtils.lerp(0.15, -0.3, scroll);
      const targetX = baseX + state.pointer.x * (isMobile ? 0.2 : 0.45);
      const targetY = baseY + state.pointer.y * (isMobile ? 0.2 : 0.35);
      const targetZ = isMobile ? -1.4 : THREE.MathUtils.lerp(0, -2.5, Math.min(scroll * 1.2, 1));
      const targetScale = isMobile ? 0.72 : 1;

      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.05);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.05);
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, 0.05);
      groupRef.current.scale.setScalar(THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, 0.05));
    }

    if (heartRef.current) {
      const beat = 1 + Math.sin(t * 2.4) * 0.03 + energy * 0.22 + hug * 0.35;
      heartRef.current.scale.setScalar(beat);
      heartRef.current.rotation.y = Math.sin(t * 0.55) * 0.4 + state.pointer.x * 0.35;
      heartRef.current.rotation.x = Math.cos(t * 0.4) * 0.12 - state.pointer.y * 0.2;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * (0.28 + energy * 0.8);
      ring1Ref.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.4) * 0.18;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * (0.22 + energy * 0.6);
      ring2Ref.current.rotation.y = Math.PI / 4 + Math.cos(t * 0.35) * 0.2;
    }
  });

  const starPositions = useMemo(
    () => [
      [-2.1, 1.3, -0.4],
      [2.2, -1.1, 0.5],
      [-1.7, -1.4, 0.6],
      [1.8, 1.5, -0.6],
      [0.1, 2.1, -0.8],
    ],
    []
  );

  return (
    <group ref={groupRef} position={[1.4, 0.15, 0]}>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.45}>
        <mesh ref={heartRef} geometry={heartGeometry}>
          <meshPhysicalMaterial
            color="#fb7185"
            emissive="#be123c"
            emissiveIntensity={0.35}
            roughness={0.12}
            metalness={0.15}
            clearcoat={1}
            clearcoatRoughness={0.08}
            iridescence={0.85}
            iridescenceIOR={1.3}
          />
        </mesh>
      </Float>

      {/* Orbiting Golden Rings */}
      <mesh ref={ring1Ref}>
        <torusGeometry args={[1.95, 0.018, 16, 100]} />
        <meshStandardMaterial
          color="#fde68a"
          emissive="#fbbf24"
          emissiveIntensity={0.85}
        />
      </mesh>
      <mesh ref={ring2Ref}>
        <torusGeometry args={[2.35, 0.012, 16, 100]} />
        <meshStandardMaterial
          color="#fda4af"
          emissive="#f43f5e"
          emissiveIntensity={0.7}
        />
      </mesh>

      {/* Orbiting Jasmine (Mulla) Blossoms */}
      <JasmineFlower position={[-1.95, 0.75, 0.5]} scale={0.78} speed={0.9} />
      <JasmineFlower position={[1.9, -0.65, 0.7]} scale={0.68} speed={1.15} />
      <JasmineFlower position={[0.45, 1.85, -0.4]} scale={0.55} speed={0.8} />

      {/* Floating 3D Doodle Stars */}
      {starPositions.map((pos, idx) => (
        <Float key={idx} speed={1.5 + idx * 0.25} floatIntensity={0.9} rotationIntensity={1.2}>
          <mesh position={pos} geometry={starGeometry}>
            <meshStandardMaterial
              color="#fef08a"
              emissive="#fbbf24"
              emissiveIntensity={0.9}
              roughness={0.2}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

/**
 * Full-screen persistent 3D WebGL backdrop.
 */
export default function Scene3D({ audioEnergyRef, scrollProgressRef, hugPulseRef }) {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 6.2], fov: 48 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
      >
        <color attach="background" args={['#090714']} />
        <fog attach="fog" args={['#090714', 6, 18]} />

        <ambientLight intensity={0.55} color="#fde68a" />
        <directionalLight position={[5, 6, 5]} intensity={1.8} color="#fff1f2" />
        <pointLight position={[-4, -3, 3]} intensity={1.5} color="#fb7185" />
        <pointLight position={[3, 2, -2]} intensity={1.4} color="#fbbf24" />

        <Stars radius={40} depth={30} count={2200} factor={3.2} saturation={0.4} fade speed={0.8} />

        <Sparkles
          count={90}
          scale={[12, 8, 8]}
          size={2.6}
          speed={0.45}
          opacity={0.75}
          color="#fde68a"
        />
        <Sparkles
          count={55}
          scale={[10, 7, 6]}
          size={2.2}
          speed={0.35}
          opacity={0.65}
          color="#fda4af"
        />

        <HeartConstellation
          audioEnergyRef={audioEnergyRef}
          scrollProgressRef={scrollProgressRef}
          hugPulseRef={hugPulseRef}
        />

        <PaperPlane radius={4.5} speed={0.32} yOffset={1.2} />
        <PaperPlane radius={3.6} speed={-0.25} yOffset={-1.1} />
      </Canvas>
    </div>
  );
}
