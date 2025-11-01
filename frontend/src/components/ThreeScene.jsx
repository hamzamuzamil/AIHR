import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, Environment } from '@react-three/drei';
import FloatingShapes from './FloatingShapes';
import { useTheme } from '../contexts/ThemeContext';

const ThreeScene = () => {
  const { theme } = useTheme();

  return (
    <Canvas
      camera={{ position: [0, 0, 12], fov: 70 }}
      style={{ width: '100%', height: '100%' }}
      dpr={[1, 2]} // Optimize performance
      gl={{ antialias: true, alpha: true }}
    >
      <Suspense fallback={null}>
        {/* Lighting setup for professional look */}
        <ambientLight intensity={theme === 'dark' ? 0.4 : 0.6} />
        <directionalLight position={[10, 10, 5]} intensity={0.8} />
        <directionalLight position={[-10, -10, -5]} intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={0.6} />
        <pointLight position={[-10, -10, -10]} intensity={0.3} />
        
        <FloatingShapes />
        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          autoRotate 
          autoRotateSpeed={0.3}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.5}
        />
        <Stars 
          radius={400} 
          depth={80} 
          count={1500} 
          factor={6} 
          fade 
          speed={0.5}
        />
      </Suspense>
    </Canvas>
  );
};

export default ThreeScene;

