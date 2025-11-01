import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const FloatingShapes = () => {
  const groupRef = useRef();

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.15) * 0.08;
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.12;
      groupRef.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.1) * 0.05;
    }
  });

  // Memoize shapes for better performance
  const shapes = useMemo(() => {
    const shapesArray = [];
    const colors = [
      '#0ea5e9', '#7dd3fc', '#38bdf8', '#0284c7', // Blue shades
      '#f59e0b', '#fbbf24', '#fcd34d', // Gold/Amber shades for dark mode
      '#8b5cf6', '#a78bfa', '#c4b5fd', // Purple shades
    ];

    // Optimized: Create 20 professional shapes with better distribution
    for (let i = 0; i < 20; i++) {
      const angle = (i / 20) * Math.PI * 2;
      const radius = 5 + Math.sin(i) * 2;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle * 1.5) * radius * 0.6;
      const z = (Math.random() - 0.5) * 6;

      shapesArray.push({
        id: i,
        position: [x, y, z],
        color: colors[i % colors.length],
        delay: i * 0.08,
        shapeType: i % 3 === 0 ? 'torus' : i % 3 === 1 ? 'octahedron' : 'icosahedron',
        size: 0.4 + (i % 3) * 0.15,
      });
    }

    return shapesArray;
  }, []);

  return (
    <group ref={groupRef}>
      {shapes.map((shape) => (
        <Shape
          key={shape.id}
          position={shape.position}
          color={shape.color}
          delay={shape.delay}
          shapeType={shape.shapeType}
          size={shape.size}
        />
      ))}
      {/* Add some connecting lines for a more professional look */}
      <ConnectionLines positions={shapes.map(s => s.position)} />
    </group>
  );
};

const Shape = React.memo(({ position, color, delay, shapeType, size }) => {
  const meshRef = useRef();

  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.elapsedTime + delay;
      meshRef.current.rotation.x = time * 0.4;
      meshRef.current.rotation.y = time * 0.5;
      meshRef.current.rotation.z = time * 0.3;
      meshRef.current.position.y = position[1] + Math.sin(time * 0.8) * 0.4;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      {shapeType === 'torus' ? (
        <torusGeometry args={[size, size * 0.3, 16, 32]} />
      ) : shapeType === 'octahedron' ? (
        <octahedronGeometry args={[size, 0]} />
      ) : shapeType === 'icosahedron' ? (
        <icosahedronGeometry args={[size, 0]} />
      ) : (
        <sphereGeometry args={[size, 16, 16]} />
      )}
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.6}
        emissive={color}
        emissiveIntensity={0.3}
        metalness={0.7}
        roughness={0.2}
      />
    </mesh>
  );
});

Shape.displayName = 'Shape';

// Connection lines for a more professional, network-like appearance
const ConnectionLines = ({ positions }) => {
  if (!positions || positions.length === 0) return null;

  const points = useMemo(() => {
    const connections = [];
    // Create connections between nearby points (optimized: only check first 12 shapes)
    for (let i = 0; i < Math.min(positions.length, 12); i++) {
      for (let j = i + 1; j < Math.min(positions.length, 12); j++) {
        const dist = Math.sqrt(
          Math.pow(positions[i][0] - positions[j][0], 2) +
          Math.pow(positions[i][1] - positions[j][1], 2) +
          Math.pow(positions[i][2] - positions[j][2], 2)
        );
        if (dist < 3.5) {
          connections.push(new THREE.Vector3(...positions[i]));
          connections.push(new THREE.Vector3(...positions[j]));
        }
      }
    }
    return connections;
  }, [positions]);

  if (points.length === 0) return null;

  const geometry = useMemo(() => {
    return new THREE.BufferGeometry().setFromPoints(points);
  }, [points]);

  return (
    <line geometry={geometry}>
      <lineBasicMaterial color="#0ea5e9" transparent opacity={0.15} />
    </line>
  );
};

export default FloatingShapes;

