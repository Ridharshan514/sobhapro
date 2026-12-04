import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF, Environment } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

// Draco decoder (required for compressed GLB)
useGLTF.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.6/");

// Building component with scroll-synced animation (matching desktop logic)
function Building() {
  const ref = useRef<THREE.Group>(null);
  const { scene } = useGLTF("/models/building.glb");
  const { size } = useThree();

  // Center the model geometry
  const modelCenter = useMemo(() => {
    const box = new THREE.Box3().setFromObject(scene);
    return box.getCenter(new THREE.Vector3());
  }, [scene]);

  // Scanner effect parameters (calibrated to keep the tower visible across the full mobile scroll)
  const { startY, travelDistance } = useMemo(() => {
    const w = size.width;
    const h = size.height;
    const aspect = h / Math.max(w, 1);
    const isTallPhone = aspect >= 2.05;

    return {
      startY: isTallPhone ? -32 : -30,
      travelDistance: isTallPhone ? 26 : 22,
    };
  }, [size.height, size.width]);

  // Tune scale for mobile screens - sized up for better visibility.
  const modelScale = useMemo(() => {
    const w = size.width;
    if (w <= 360) return 0.72;
    if (w <= 430) return 0.78;
    return 0.82;
  }, [size.width]);

  // Smooth interpolation refs
  const currentY = useRef(startY);
  const currentRotY = useRef(0);

  // Smooth scroll progress itself (avoids mobile scroll "chunking")
  const scrollSmooth = useRef(0);

  // Keep refs aligned when startY changes (orientation/resize)
  useEffect(() => {
    currentY.current = startY;
  }, [startY]);

  // Track a stable max scroll distance (doc height can change as images load)
  const maxScrollRef = useRef(1);
  useEffect(() => {
    let raf = 0;

    const recomputeMax = () => {
      raf = 0;
      const doc = document.documentElement;
      const max = (doc.scrollHeight || 0) - (window.innerHeight || 0);
      maxScrollRef.current = Math.max(max, 1);
    };

    const requestRecompute = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(recomputeMax);
    };

    // Initial + keep updated
    requestRecompute();

    const ro = new ResizeObserver(requestRecompute);
    ro.observe(document.documentElement);

    window.addEventListener("resize", requestRecompute);
    window.visualViewport?.addEventListener("resize", requestRecompute);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", requestRecompute);
      window.visualViewport?.removeEventListener("resize", requestRecompute);
    };
  }, []);

  useFrame((_, delta) => {
    if (!ref.current) return;

    const scrollTop = window.scrollY || 0;
    const progress = THREE.MathUtils.clamp(scrollTop / maxScrollRef.current, 0, 1);

    // Smooth progress (frame-rate independent)
    const smoothPerFrame = 0.10;
    const t = 1 - Math.pow(1 - smoothPerFrame, delta * 60);
    scrollSmooth.current += (progress - scrollSmooth.current) * t;

    const offset = scrollSmooth.current;

    const targetY = startY + offset * travelDistance;
    const targetRotY = offset * Math.PI;

    // Smooth model motion (frame-rate independent)
    const motionPerFrame = 0.08;
    const m = 1 - Math.pow(1 - motionPerFrame, delta * 60);
    currentY.current += (targetY - currentY.current) * m;
    currentRotY.current += (targetRotY - currentRotY.current) * m;

    ref.current.position.y = currentY.current;
    ref.current.rotation.y = currentRotY.current;
  });

  return (
    <group
      ref={ref}
      position={[0, startY, 0]}
      scale={[modelScale, modelScale, modelScale]}
    >
      <group position={[-modelCenter.x, -modelCenter.y, -modelCenter.z]}>
        <primitive object={scene} />
      </group>
    </group>
  );
}

export function MobileBuildingBackground() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <Canvas
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          powerPreference: "high-performance",
          alpha: true,
          // IMPORTANT: preserveDrawingBuffer hurts performance on mobile
          preserveDrawingBuffer: false,
        }}
        // Slightly wider FOV + farther camera matches the desktop feel and keeps the tower present
        camera={{ position: [0, 6, 28], fov: 38, near: 0.1, far: 250 }}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
        }}
      >
        {/* Bright lighting for clear silver appearance */}
        <ambientLight intensity={1.8} color="#ffffff" />
        <directionalLight position={[8, 18, 10]} intensity={2.5} color="#f0f4ff" />
        <directionalLight position={[-6, 10, -8]} intensity={1.2} color="#e8f0ff" />
        <directionalLight position={[0, 20, 5]} intensity={1.5} color="#ffffff" />

        <Environment preset="city" />

        {/* Lighter fog for better visibility */}
        <fog attach="fog" args={["#1a1a2e", 25, 60]} />

        <Suspense fallback={null}>
          <Building />
        </Suspense>
      </Canvas>

      {/* Minimal overlay for maximum building visibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-black/10 pointer-events-none" />
    </div>
  );
}

useGLTF.preload("/models/building.glb");

