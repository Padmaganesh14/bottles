import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment, ContactShadows, Float } from '@react-three/drei';
import * as THREE from 'three';

interface BottleModelProps {
  scrollY: number;
}

function BottleModel({ scrollY }: BottleModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  
  // Try to load the 3D model, fallback to a simple bottle shape if not available
  let gltf: { scene?: THREE.Object3D } | null = null;
  try {
    gltf = useGLTF('/models/perfume-bottle.glb');
  } catch (e) {
    gltf = null;
  }

  useFrame((state) => {
    if (groupRef.current) {
      // Slow auto-rotation
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.15;
      // Subtle floating motion
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
    }
  });

  if (gltf?.scene) {
    return (
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
        <group ref={groupRef} scale={2.5}>
          <primitive object={gltf.scene} />
        </group>
      </Float>
    );
  }

  // Fallback: Create a stylized perfume bottle shape
  return (
    <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.3}>
      <group ref={groupRef}>
        {/* Bottle body */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.4, 0.5, 1.8, 32]} />
          <meshPhysicalMaterial
            color="#1a1a2e"
            metalness={0.1}
            roughness={0.1}
            transmission={0.9}
            thickness={0.5}
            envMapIntensity={1}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>
        
        {/* Bottle neck */}
        <mesh position={[0, 1.1, 0]}>
          <cylinderGeometry args={[0.15, 0.2, 0.4, 32]} />
          <meshPhysicalMaterial
            color="#1a1a2e"
            metalness={0.1}
            roughness={0.1}
            transmission={0.9}
            thickness={0.3}
            envMapIntensity={1}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>
        
        {/* Cap */}
        <mesh position={[0, 1.5, 0]}>
          <boxGeometry args={[0.35, 0.4, 0.35]} />
          <meshStandardMaterial
            color="#c9a962"
            metalness={0.9}
            roughness={0.2}
          />
        </mesh>
        
        {/* Liquid inside */}
        <mesh position={[0, -0.2, 0]}>
          <cylinderGeometry args={[0.35, 0.45, 1.2, 32]} />
          <meshPhysicalMaterial
            color="#8b7355"
            metalness={0}
            roughness={0.1}
            transmission={0.6}
            thickness={1}
            envMapIntensity={0.5}
          />
        </mesh>
      </group>
    </Float>
  );
}

function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center h-full">
      <div className="w-16 h-16 border-2 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

interface PerfumeBottle3DProps {
  scrollY?: number;
  className?: string;
}

export default function PerfumeBottle3D({ scrollY = 0, className = '' }: PerfumeBottle3DProps) {
  return (
    <div className={`w-full h-full ${className}`}>
      <Suspense fallback={<LoadingSpinner />}>
        <Canvas
          camera={{ position: [0, 0, 5], fov: 45 }}
          gl={{ antialias: true, alpha: true }}
          style={{ background: 'transparent' }}
        >
          {/* Lighting setup for luxury feel */}
          <ambientLight intensity={0.3} />
          <spotLight
            position={[5, 10, 5]}
            angle={0.3}
            penumbra={1}
            intensity={1}
            color="#fff8e7"
            castShadow
          />
          <spotLight
            position={[-5, 5, -5]}
            angle={0.5}
            penumbra={1}
            intensity={0.5}
            color="#c9a962"
          />
          <pointLight position={[0, -5, 0]} intensity={0.3} color="#c9a962" />
          
          {/* Environment for reflections */}
          <Environment preset="city" />
          
          {/* The bottle */}
          <BottleModel scrollY={scrollY} />
          
          {/* Contact shadow for grounding */}
          <ContactShadows
            position={[0, -1.5, 0]}
            opacity={0.4}
            scale={10}
            blur={2}
            far={4}
            color="#c9a962"
          />
          
          {/* Orbit controls for interactivity */}
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            minPolarAngle={Math.PI / 3}
            maxPolarAngle={Math.PI / 1.8}
            autoRotate
            autoRotateSpeed={0.5}
          />
        </Canvas>
      </Suspense>
    </div>
  );
}

// Preload the model
try {
  useGLTF.preload('/models/perfume-bottle.glb');
} catch (e) {
  // Model not available, will use fallback
}