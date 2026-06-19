'use client';

import { useGameStore } from '@/store/gameStore';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Sky, Cloud, ContactShadows, Sparkles } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';

// --- PROCEDURAL ANIME SHAPES ---
const createIslandShape = (radius: number, jaggedness: number, seed: number, expand: number = 0) => {
  const shape = new THREE.Shape();
  const segments = 40;
  // Simple seeded random function
  const random = () => {
    const x = Math.sin(seed++) * 10000;
    return x - Math.floor(x);
  };
  
  for (let i = 0; i < segments; i++) {
    const angle = (i / segments) * Math.PI * 2;
    // Base radius + jaggedness + expansion layer offset
    const r = Math.max(0.1, radius + (random() - 0.5) * jaggedness + expand);
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  return shape;
};

// --- SCENE COMPONENTS ---

type TreeState = 'bare' | 'dead_leaves' | 'alive';

function PineTree({ position, scale = 1, state = 'alive' }: { position: [number, number, number], scale?: number, state?: TreeState }) {
  if (state === 'bare') {
    return (
      <group position={position} scale={scale}>
        <mesh position={[0, 0.5, 0]} castShadow>
          <cylinderGeometry args={[0.08, 0.15, 1]} />
          <meshStandardMaterial flatShading={true} roughness={0.8} metalness={0.1} color="#4a4036" />
        </mesh>
        <mesh position={[0, 1.2, 0]} rotation={[0, 0, 0.4]} castShadow>
          <cylinderGeometry args={[0.02, 0.08, 0.6]} />
          <meshStandardMaterial flatShading={true} roughness={0.8} metalness={0.1} color="#4a4036" />
        </mesh>
        <mesh position={[-0.2, 0.8, 0]} rotation={[0, 0, -0.5]} castShadow>
          <cylinderGeometry args={[0.02, 0.05, 0.4]} />
          <meshStandardMaterial flatShading={true} roughness={0.8} metalness={0.1} color="#4a4036" />
        </mesh>
      </group>
    );
  }

  if (state === 'dead_leaves') {
    return (
      <group position={position} scale={scale}>
        <mesh position={[0, 0.5, 0]} castShadow>
          <cylinderGeometry args={[0.1, 0.2, 1]} />
          <meshStandardMaterial flatShading={true} roughness={0.6} metalness={0.1} color="#4a4036" />
        </mesh>
        <mesh position={[0, 1.5, 0]} castShadow>
          <coneGeometry args={[1, 2, 8]} />
          <meshStandardMaterial flatShading={true} roughness={0.8} metalness={0.1} color="#b45309" />
        </mesh>
        <mesh position={[0, 2.5, 0]} castShadow>
          <coneGeometry args={[0.8, 1.5, 8]} />
          <meshStandardMaterial flatShading={true} roughness={0.8} metalness={0.1} color="#92400e" />
        </mesh>
      </group>
    );
  }

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.5, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.2, 1]} />
        <meshStandardMaterial flatShading={true} roughness={0.6} metalness={0.1} color="#5c4033" />
      </mesh>
      <mesh position={[0, 1.5, 0]} castShadow>
        <coneGeometry args={[1, 2, 8]} />
        <meshStandardMaterial flatShading={true} roughness={0.6} metalness={0.1} color="#2d7a3e" />
      </mesh>
      <mesh position={[0, 2.5, 0]} castShadow>
        <coneGeometry args={[0.8, 1.5, 8]} />
        <meshStandardMaterial flatShading={true} roughness={0.6} metalness={0.1} color="#348c48" />
      </mesh>
    </group>
  );
}

function EcoHouse({ position, scale = 1 }: { position: [number, number, number], scale?: number }) {
  return (
    <group position={position} scale={scale}>
      {/* Base House */}
      <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial flatShading={true} roughness={0.9} color="#e2e8f0" />
      </mesh>
      {/* Roof */}
      <mesh position={[0, 1.25, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[0.9, 0.8, 4]} />
        <meshStandardMaterial flatShading={true} roughness={0.8} color="#0f172a" />
      </mesh>
      {/* Glowing Window 1 */}
      <mesh position={[0.2, 0.5, 0.51]}>
        <planeGeometry args={[0.3, 0.3]} />
        <meshBasicMaterial color="#fde047" />
      </mesh>
      {/* Glowing Window 2 */}
      <mesh position={[-0.2, 0.5, 0.51]}>
        <planeGeometry args={[0.3, 0.3]} />
        <meshBasicMaterial color="#fde047" />
      </mesh>
    </group>
  );
}

function AnimeRock({ position, color, scale = 1 }: { position: [number, number, number], color: string, scale?: number }) {
  return (
    <mesh position={position} scale={scale} castShadow receiveShadow>
      <dodecahedronGeometry args={[1, 0]} />
      <meshStandardMaterial flatShading={true} roughness={0.6} metalness={0.1} color={color} />
    </mesh>
  );
}

function WindTurbine({ position }: { position: [number, number, number] }) {
  const bladeRef = useRef<THREE.Group>(null);
  const groupRef = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (bladeRef.current) bladeRef.current.rotation.z += delta * 2;
    if (groupRef.current) {
      groupRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.05);
    }
  });
  return (
    <group position={position} scale={[0, 0, 0]} ref={groupRef}>
      <mesh position={[0, 2, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.2, 4]} />
        <meshStandardMaterial flatShading={true} roughness={0.6} metalness={0.1} color="#e2e8f0" />
      </mesh>
      <group position={[0, 4, 0.2]} ref={bladeRef}>
        <mesh castShadow>
          <boxGeometry args={[0.2, 0.2, 0.2]} />
          <meshStandardMaterial flatShading={true} roughness={0.6} metalness={0.1} color="#cbd5e1" />
        </mesh>
        {[0, 1, 2].map((i) => (
          <mesh key={i} rotation={[0, 0, (i * Math.PI * 2) / 3]} position={[0, 0, 0]} castShadow>
            <boxGeometry args={[0.1, 3, 0.05]} />
            <meshStandardMaterial flatShading={true} roughness={0.6} metalness={0.1} color="#cbd5e1" />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function SolarPanel({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.05);
    }
  });
  return (
    <group position={position} scale={[0, 0, 0]} ref={groupRef}>
      {/* Base pole */}
      <mesh position={[0, 0.4, 0]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 0.8]} />
        <meshStandardMaterial flatShading={true} roughness={0.6} metalness={0.1} color="#64748b" />
      </mesh>
      {/* Slanted blue panel */}
      <mesh position={[0, 0.8, 0]} rotation={[Math.PI / 6, 0, 0]} castShadow>
        <boxGeometry args={[1.5, 0.1, 1.2]} />
        <meshStandardMaterial flatShading={true} roughness={0.2} metalness={0.8} color="#0ea5e9" />
      </mesh>
    </group>
  );
}

function FloatingIsland({ position, radius, depth, seed, isMain, islandItems = [], level = 1 }: any) {
  const treeState: TreeState = level <= 2 ? 'bare' : (level === 3 ? 'dead_leaves' : 'alive');
  const grassColor = level <= 3 ? "#9ca3af" : (level >= 5 ? "#22c55e" : "#4ade80");

  // We generate multiple shapes for the layers to give it a jagged, layered cliff look
  const grassShape = useMemo(() => createIslandShape(radius, 2.5, seed, 0.3), [radius, seed]);
  const dirtShape = useMemo(() => createIslandShape(radius, 2.5, seed, 0.0), [radius, seed]);
  const cliff1Shape = useMemo(() => createIslandShape(radius, 2.5, seed, -0.5), [radius, seed]);
  const cliff2Shape = useMemo(() => createIslandShape(radius, 2.5, seed, -1.5), [radius, seed]);
  const cliff3Shape = useMemo(() => createIslandShape(radius, 2.5, seed, -2.5), [radius, seed]);
  const cliff4Shape = useMemo(() => createIslandShape(radius, 2.5, seed, -3.5), [radius, seed]);

  const extrudeSettings = { bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: 0.1, bevelThickness: 0.1 };
  
  return (
    <group position={position}>
      <Float speed={1.5} rotationIntensity={0.05} floatIntensity={0.2} floatingRange={[-0.5, 0.5]}>
        
        {/* Layer 1: Grass Overhang */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.2, 0]} castShadow receiveShadow>
          <extrudeGeometry args={[grassShape, { ...extrudeSettings, depth: 0.4 }]} />
          <meshStandardMaterial flatShading={true} roughness={0.6} metalness={0.1} color={grassColor} />
        </mesh>
        
        {/* Layer 2: Dirt */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, 0]} castShadow receiveShadow>
          <extrudeGeometry args={[dirtShape, { ...extrudeSettings, depth: 0.4 }]} />
          <meshStandardMaterial flatShading={true} roughness={0.6} metalness={0.1} color="#78350f" />
        </mesh>

        {/* Layer 3: Upper Cliff */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -depth * 0.3, 0]} castShadow receiveShadow>
          <extrudeGeometry args={[cliff1Shape, { ...extrudeSettings, depth: depth * 0.3 - 0.2 }]} />
          <meshStandardMaterial flatShading={true} roughness={0.6} metalness={0.1} color="#78716c" />
        </mesh>

        {/* Layer 4: Mid Cliff */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -depth * 0.6, 0]} castShadow receiveShadow>
          <extrudeGeometry args={[cliff2Shape, { ...extrudeSettings, depth: depth * 0.3 }]} />
          <meshStandardMaterial flatShading={true} roughness={0.6} metalness={0.1} color="#57534e" />
        </mesh>

        {/* Layer 5: Lower Cliff (Tapering) */}
        {radius > 4 && (
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -depth * 0.85, 0]} castShadow receiveShadow>
            <extrudeGeometry args={[cliff3Shape, { ...extrudeSettings, depth: depth * 0.25 }]} />
            <meshStandardMaterial flatShading={true} roughness={0.6} metalness={0.1} color="#44403c" />
          </mesh>
        )}
        
        {/* Layer 6: Bottom Tip */}
        {radius > 5 && (
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -depth * 1.1, 0]} castShadow receiveShadow>
            <extrudeGeometry args={[cliff4Shape, { ...extrudeSettings, depth: depth * 0.25 }]} />
            <meshStandardMaterial flatShading={true} roughness={0.6} metalness={0.1} color="#292524" />
          </mesh>
        )}

        {isMain && (
          <group position={[0, 0.2, 0]}>
            {/* Base trees for Level 1+ */}
            <PineTree position={[-3, 0, -2]} scale={1.2} state={treeState} />
            <PineTree position={[4, 0, -3]} scale={0.8} state={treeState} />
            
            {/* Added at Level 2+ */}
            {level >= 2 && (
              <>
                <PineTree position={[-2, 0, 4]} scale={1.5} state={treeState} />
                <PineTree position={[1, 0, 5]} scale={1.1} state={treeState} />
              </>
            )}

            {/* Added at Level 3+ */}
            {level >= 3 && (
               <PineTree position={[5, 0, 1]} scale={0.9} state={treeState} />
            )}
            
            {/* Additional Trees & Civilization at Level 5+ */}
            {level >= 5 && (
              <>
                <EcoHouse position={[-4, 0, -5]} scale={0.8} />
                <EcoHouse position={[-1, 0, -6]} scale={0.9} />
                <PineTree position={[-6, 0, 0]} scale={1.0} state={treeState} />
                <PineTree position={[0, 0, 7]} scale={1.2} state={treeState} />
                <PineTree position={[6, 0, -1]} scale={0.7} state={treeState} />
              </>
            )}

            <AnimeRock position={[3, 0.5, 2]} color="#94a3b8" />
            <AnimeRock position={[-4, 0.3, 1]} color="#64748b" scale={0.6} />
            <AnimeRock position={[0, 0.4, -4]} color="#cbd5e1" scale={0.8} />
            {/* Render purchased items using a spiral layout to keep them on the island */}
            {islandItems.map((item: string, index: number) => {
               const angle = index * 2.4; // Golden ratio spiral
               const r = 2.5 + Math.sqrt(index) * 1.8; 
               
               // Do not render items that fall off the edge of the island
               if (r > radius - 2) return null;

               const pos: [number, number, number] = [
                 Math.cos(angle) * r, 
                 0, 
                 Math.sin(angle) * r
               ];
               
               if (item === 'wind_turbine') return <WindTurbine key={index} position={pos} />;
               if (item === 'solar_panel') return <SolarPanel key={index} position={pos} />;
               return null;
            })}
          </group>
        )}

        {!isMain && (
          <group position={[0, 0.2, 0]}>
            {/* Base tree */}
            <PineTree position={[0, 0, 0]} scale={1.3} state={treeState} />
            
            {/* Added at Level 2+ */}
            {level >= 2 && radius > 5 && <PineTree position={[2, 0, -1]} scale={0.9} state={treeState} />}
            
            {/* Added at Level 3+ */}
            {level >= 3 && radius > 5 && <PineTree position={[-1, 0, 2]} scale={1.1} state={treeState} />}
            
            {/* Extra population for Level 5+ */}
            {level >= 5 && radius > 6 && (
              <>
                <PineTree position={[-3, 0, -2]} scale={1.2} state={treeState} />
                <EcoHouse position={[0, 0, 3]} scale={0.7} />
              </>
            )}
          </group>
        )}
      </Float>
    </group>
  );
}

function IslandScene({ level, islandItems, environmentHealth }: any) {
  // Sparkles configuration based on environmentHealth
  const sparklesConfig = useMemo(() => {
    switch (environmentHealth) {
      case 'Critical Smog':
        return { count: 100, color: '#4a4a4a', scale: 25, size: 6, speed: 0.1, opacity: 0.8, position: [0, 2, 0] as [number, number, number] };
      case 'Crystal Clear':
        return { count: 150, color: '#10b981', scale: 30, size: 3, speed: 0.8, opacity: 0.9, position: [0, 8, 0] as [number, number, number] };
      case 'Neutral':
      default:
        return { count: 50, color: '#f8fafc', scale: 25, size: 2, speed: 0.3, opacity: 0.4, position: [0, 5, 0] as [number, number, number] };
    }
  }, [environmentHealth]);

  // Dynamic Mood parameters based on Level
  const isGloomy = level <= 3;
  const ambientIntensity = isGloomy ? 0.6 : 0.4;
  const hemiGround = isGloomy ? '#4b5563' : '#5c527f';
  const hemiSky = isGloomy ? '#64748b' : '#7fd6ff';
  const dirLightIntensity = isGloomy ? 1.2 : 1.5;
  const dirLightColor = isGloomy ? '#e5e7eb' : '#fffaf0';
  
  const skyTurbidity = isGloomy ? 8 : 0.2;
  const skyRayleigh = isGloomy ? 1.5 : 0.1;
  const cloudColor = isGloomy ? "#94a3b8" : "#ffffff";
  const darkCloudColor = isGloomy ? "#64748b" : "#ffffff";
  const sunPos: [number, number, number] = isGloomy ? [0, -2, -10] : [20, 10, 20];

  return (
    <>
      <ambientLight intensity={ambientIntensity} />
      <hemisphereLight args={[hemiSky, hemiGround, 0.4]} />
      <directionalLight 
        position={[20, 40, 20]} 
        intensity={dirLightIntensity} 
        color={dirLightColor}
        castShadow 
        shadow-mapSize={[2048, 2048]} 
        shadow-bias={-0.0001}
      />
      
      {/* Dynamic Sky */}
      <Sky sunPosition={sunPos} turbidity={skyTurbidity} rayleigh={skyRayleigh} />
      
      {/* High altitude clouds */}
      <Cloud position={[-10, 30, -20]} speed={0.1} opacity={0.5} scale={2} color={cloudColor} />
      <Cloud position={[20, 25, -10]} speed={0.15} opacity={0.5} scale={1.5} color={cloudColor} />
      <Cloud position={[0, 35, 15]} speed={0.1} opacity={0.4} scale={2.5} color={cloudColor} />

      {/* Light coming from below to brightly illuminate the sea of clouds */}
      <directionalLight position={[0, -40, 0]} intensity={isGloomy ? 0.5 : 2} color={cloudColor} />

      {/* Sea of Clouds below the islands */}
      <group position={[0, -15, 0]}>
        <Cloud position={[0, 0, 0]} speed={0.2} opacity={0.8} scale={4} color={cloudColor} />
        <Cloud position={[-30, -5, -30]} speed={0.1} opacity={1} scale={5} color={darkCloudColor} />
        <Cloud position={[30, -2, -20]} speed={0.15} opacity={0.9} scale={4.5} color={cloudColor} />
        <Cloud position={[20, -8, 30]} speed={0.1} opacity={1} scale={6} color={darkCloudColor} />
        <Cloud position={[-20, -3, 20]} speed={0.2} opacity={0.8} scale={5} color={cloudColor} />
      </group>

      <ContactShadows position={[0, -0.01, 0]} opacity={0.6} scale={20} blur={2.5} far={4.5} />

      <Sparkles 
        position={sparklesConfig.position}
        count={sparklesConfig.count} 
        scale={sparklesConfig.scale} 
        size={sparklesConfig.size} 
        speed={sparklesConfig.speed} 
        opacity={sparklesConfig.opacity} 
        color={sparklesConfig.color} 
      />

      {/* Foreground Main Island */}
      <FloatingIsland 
        position={[0, 0, 0]} 
        radius={12} 
        depth={10} 
        seed={42} 
        isMain={true} 
        islandItems={islandItems} 
        level={level}
      />

      {/* Background Islands floating at varying heights */}
      <FloatingIsland 
        position={[-25, -5, -20]} 
        radius={8} 
        depth={8} 
        seed={13} 
        isMain={false} 
        level={level}
      />
      
      <FloatingIsland 
        position={[22, 6, -15]} 
        radius={6} 
        depth={6} 
        seed={99} 
        isMain={false} 
        level={level}
      />

      <FloatingIsland 
        position={[15, -10, 25]} 
        radius={9} 
        depth={9} 
        seed={77} 
        isMain={false} 
        level={level}
      />
      
      <FloatingIsland 
        position={[-18, 8, 18]} 
        radius={4} 
        depth={4} 
        seed={22} 
        isMain={false} 
        level={level}
      />

      <OrbitControls 
        enablePan={true} 
        minPolarAngle={Math.PI / 8} 
        maxPolarAngle={Math.PI / 1.8} 
        minDistance={15} 
        maxDistance={60} 
        autoRotate 
        autoRotateSpeed={0.2} 
      />
    </>
  );
}

export default function SanctuaryView() {
  const { level, islandItems, environmentHealth } = useGameStore();

  return (
    <div className="absolute inset-0 z-0 bg-sky-200">
      <Canvas shadows camera={{ position: [0, 10, 30], fov: 45 }}>
        <IslandScene level={level} islandItems={islandItems} environmentHealth={environmentHealth} />
        <EffectComposer>
          <Bloom luminanceThreshold={1} mipmapBlur intensity={0.5} />
          <Vignette eskil={false} offset={0.1} darkness={1.1} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}