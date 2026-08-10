import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const FloatingSphere = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (!meshRef.current) return;
    
    // Parallax effect based on mouse movement
    const targetX = (state.pointer.x * Math.PI) / 4;
    const targetY = (state.pointer.y * Math.PI) / 4;
    
    meshRef.current.rotation.y += (targetX - meshRef.current.rotation.y) * 0.05;
    meshRef.current.rotation.x += (targetY - meshRef.current.rotation.x) * 0.05;
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[1.5, 64, 64]} />
        <MeshDistortMaterial 
          color="#0a0a0a" 
          attach="material" 
          distort={0.4} 
          speed={2} 
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
    </Float>
  );
};

const Scene = () => {
  return (
    <>
      <color attach="background" args={['transparent']} />
      <fog attach="fog" args={['#0B0C10', 5, 15]} />
      
      <ambientLight intensity={0.5} />
      
      {/* Neon Violet */}
      <pointLight position={[5, 5, 5]} intensity={100} color="#8A2BE2" distance={20} />
      {/* Electric Cyan */}
      <pointLight position={[-5, -5, 5]} intensity={100} color="#00F0FF" distance={20} />
      <pointLight position={[0, -5, -5]} intensity={50} color="#8A2BE2" distance={20} />
      
      <FloatingSphere />
    </>
  );
};

export default function FloatingHeroCanvas() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <Scene />
      </Canvas>
    </div>
  );
}
