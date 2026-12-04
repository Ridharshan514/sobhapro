import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { 
  ScrollControls, 
  useScroll, 
  Environment,
  useProgress,
  Html,
  Stars
} from '@react-three/drei';
import * as THREE from 'three';

// Tapered spire building (Burj Khalifa inspired)
function TaperedSpire() {
  const groupRef = useRef<THREE.Group>(null);
  const scroll = useScroll();

  // Create Burj Khalifa-style tapered structure with 6 decreasing cylinders
  const segments = useMemo(() => {
    const segs = [];
    let currentY = 0;

    // Base platform
    segs.push({
      radiusTop: 2.0,
      radiusBottom: 2.2,
      height: 1.5,
      y: currentY + 0.75,
      segments: 6,
    });
    currentY += 1.5;

    // Main tower sections - progressively smaller (Burj Khalifa style)
    const towerConfig = [
      { radiusTop: 1.8, radiusBottom: 2.0, height: 4, segments: 6 },
      { radiusTop: 1.5, radiusBottom: 1.8, height: 3.5, segments: 6 },
      { radiusTop: 1.2, radiusBottom: 1.5, height: 3, segments: 6 },
      { radiusTop: 0.9, radiusBottom: 1.2, height: 2.5, segments: 6 },
      { radiusTop: 0.6, radiusBottom: 0.9, height: 2, segments: 6 },
      { radiusTop: 0.3, radiusBottom: 0.6, height: 1.5, segments: 6 },
    ];

    towerConfig.forEach((config) => {
      segs.push({
        ...config,
        y: currentY + config.height / 2,
      });
      currentY += config.height;
    });

    // Spire needle at top
    segs.push({
      radiusTop: 0.05,
      radiusBottom: 0.3,
      height: 3,
      y: currentY + 1.5,
      segments: 6,
      isSpire: true,
    });

    return segs;
  }, []);

  // Animate based on scroll with Dogstudio-style movements
  useFrame(() => {
    if (!groupRef.current) return;
    
    const offset = scroll.offset;

    // Scroll 0 (Hero): Building centered, camera at base
    if (offset < 0.2) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        0,
        0.04
      );
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        0,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0,
        0.04
      );
      groupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(groupRef.current.scale.x, 1, 0.04)
      );
    } 
    // Scroll 0.2: Camera moves up and zooms out
    else if (offset < 0.5) {
      const t = (offset - 0.2) / 0.3;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        Math.PI * t,
        0.04
      );
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        0,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.05 * t,
        0.04
      );
    } 
    // Scroll 0.5: Building rotates 180° and shifts RIGHT
    else if (offset < 0.8) {
      const t = (offset - 0.5) / 0.3;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        Math.PI,
        0.04
      );
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        5 * t,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0,
        0.04
      );
    } 
    // Scroll 0.8: Top-down view
    else {
      const t = (offset - 0.8) / 0.2;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -Math.PI / 4 * t,
        0.04
      );
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        5 - 5 * t,
        0.04
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        Math.PI + Math.PI / 2 * t,
        0.04
      );
    }
  });

  return (
    <group ref={groupRef} position={[0, -10, 0]}>
      {segments.map((seg, i) => (
        <mesh key={i} position={[0, seg.y, 0]}>
          <cylinderGeometry 
            args={[seg.radiusTop, seg.radiusBottom, seg.height, seg.segments, 1]} 
          />
          {seg.isSpire ? (
            // Spire uses metallic gold-tinted material
            <meshPhysicalMaterial
              color="#c9a962"
              metalness={0.95}
              roughness={0.1}
              clearcoat={1}
              clearcoatRoughness={0.1}
              envMapIntensity={2}
            />
          ) : (
            // Main building: High-end architectural dark glass
            <meshPhysicalMaterial
              color="#374151"
              transmission={0.95}
              roughness={0.1}
              metalness={0.9}
              clearcoat={1}
              clearcoatRoughness={0.05}
              thickness={2}
              ior={1.5}
              envMapIntensity={1.5}
              transparent
            />
          )}
        </mesh>
      ))}

      {/* Structural edge rings for visual depth */}
      {segments.slice(0, -1).map((seg, i) => (
        <mesh key={`ring-${i}`} position={[0, seg.y + seg.height / 2, 0]}>
          <torusGeometry args={[seg.radiusTop * 1.02, 0.02, 8, seg.segments]} />
          <meshStandardMaterial 
            color="#10b981" 
            emissive="#10b981"
            emissiveIntensity={0.5}
            metalness={0.8}
            roughness={0.2}
          />
        </mesh>
      ))}

      {/* Accent lights */}
      <pointLight position={[0, 25, 0]} intensity={2} color="#10b981" distance={30} />
      <pointLight position={[4, 12, 4]} intensity={1} color="#c9a962" distance={20} />
      <pointLight position={[-4, 8, -4]} intensity={1} color="#10b981" distance={15} />
    </group>
  );
}

// Floating particles for atmosphere
function Particles() {
  const particlesRef = useRef<THREE.Points>(null);
  const count = 150;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 40;
      pos[i * 3 + 1] = Math.random() * 50 - 15;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 40;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (!particlesRef.current) return;
    particlesRef.current.rotation.y = state.clock.elapsedTime * 0.015;
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#c9a962"
        transparent
        opacity={0.4}
        sizeAttenuation
      />
    </points>
  );
}

// Camera controller with scroll-based animation
function CameraRig() {
  const scroll = useScroll();

  useFrame((state) => {
    const offset = scroll.offset;

    // Scroll 0 (Hero): Close up at base, looking up
    if (offset < 0.2) {
      state.camera.position.lerp(
        new THREE.Vector3(0, -4, 18),
        0.04
      );
      state.camera.lookAt(0, 8, 0);
    } 
    // Scroll 0.2: Zoom out, move up to reveal height
    else if (offset < 0.5) {
      const t = (offset - 0.2) / 0.3;
      state.camera.position.lerp(
        new THREE.Vector3(8 * t, 5 + 8 * t, 22),
        0.04
      );
      state.camera.lookAt(0, 10, 0);
    } 
    // Scroll 0.5: Side view with building shifted right
    else if (offset < 0.8) {
      state.camera.position.lerp(
        new THREE.Vector3(-10, 6, 16),
        0.04
      );
      state.camera.lookAt(3, 8, 0);
    } 
    // Scroll 0.8-1.0: Top-down view and return to center
    else {
      const t = (offset - 0.8) / 0.2;
      state.camera.position.lerp(
        new THREE.Vector3(0, 20 + 5 * t, 12 - 4 * t),
        0.04
      );
      state.camera.lookAt(0, 5, 0);
    }
  });

  return null;
}

// Loading component
function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
        <span className="text-emerald-400 font-medium">{progress.toFixed(0)}%</span>
      </div>
    </Html>
  );
}

// Main 3D Experience
function Experience() {
  return (
    <>
      <CameraRig />
      
      {/* Subtle ambient and directional lighting */}
      <ambientLight intensity={0.15} />
      <directionalLight position={[10, 30, 10]} intensity={0.8} color="#ffffff" />
      <spotLight 
        position={[0, 40, 0]} 
        intensity={1.5} 
        color="#10b981" 
        angle={0.2} 
        penumbra={1}
      />

      {/* Night environment for realistic glass reflections */}
      <Environment preset="night" background={false} />

      {/* Background stars for depth */}
      <Stars 
        radius={100} 
        depth={50} 
        count={2000} 
        factor={3} 
        saturation={0} 
        fade 
        speed={0.5}
      />

      {/* Main tapered spire building */}
      <TaperedSpire />

      {/* Atmospheric particles */}
      <Particles />

      {/* Ground plane with reflective surface */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -12, 0]}>
        <planeGeometry args={[120, 120]} />
        <meshPhysicalMaterial 
          color="#0f172a" 
          metalness={0.95} 
          roughness={0.15}
          envMapIntensity={0.3}
        />
      </mesh>

      {/* Depth fog */}
      <fog attach="fog" args={['#0f172a', 25, 80]} />
    </>
  );
}

// Scene Container - fixed behind all content
export function SceneContainer() {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, -4, 18], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['#0f172a']} />
        <ScrollControls pages={6} damping={0.2}>
          <Experience />
        </ScrollControls>
      </Canvas>
    </div>
  );
}

export default SceneContainer;
