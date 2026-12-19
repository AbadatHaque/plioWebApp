import { useMemo, useRef, Component } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

function Sculpture({ pointer }) {
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const particlesRef = useRef(null);

  const particlePositions = useMemo(() => {
    const count = 220;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const r = 2.15 + Math.random() * 1.45;
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    const px = pointer.current.x;
    const py = pointer.current.y;

    if (outerRef.current) {
      outerRef.current.rotation.y += dt * 0.11;
      outerRef.current.rotation.x = THREE.MathUtils.lerp(
        outerRef.current.rotation.x,
        py * 0.35 + Math.sin(t * 0.25) * 0.08,
        0.04
      );
      outerRef.current.rotation.z = THREE.MathUtils.lerp(
        outerRef.current.rotation.z,
        -px * 0.22,
        0.04
      );
    }

    if (innerRef.current) {
      innerRef.current.rotation.y -= dt * 0.18;
      innerRef.current.rotation.x += dt * 0.09;
    }

    if (particlesRef.current) {
      particlesRef.current.rotation.y += dt * 0.045;
      particlesRef.current.rotation.x = THREE.MathUtils.lerp(
        particlesRef.current.rotation.x,
        py * 0.18,
        0.03
      );
    }
  });

  return (
    <group position={[0.4, 0, 0]}>
      {/* Outer geodesic wireframe */}
      <mesh ref={outerRef}>
        <icosahedronGeometry args={[2.05, 1]} />
        <meshBasicMaterial
          color="#F4F4F0"
          wireframe
          transparent
          opacity={0.09}
        />
      </mesh>

      {/* Inner electric lime core wireframe */}
      <mesh ref={innerRef} scale={0.62}>
        <octahedronGeometry args={[1.55, 0]} />
        <meshBasicMaterial
          color="#B8FF36"
          wireframe
          transparent
          opacity={0.28}
        />
      </mesh>

      {/* Ambient orbital particles */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlePositions.length / 3}
            array={particlePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#B8FF36"
          size={0.028}
          transparent
          opacity={0.45}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export default function HeroCanvas3D({ pointer }) {
  return (
    <CanvasErrorBoundary>
      <div className="pointer-events-none absolute inset-0 z-0 opacity-85" aria-hidden="true">
        <Canvas
          camera={{ position: [0, 0, 5.8], fov: 44 }}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        >
          <Sculpture pointer={pointer} />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
