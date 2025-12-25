import { useMemo } from 'react';
import * as THREE from 'three';

interface TerrainChunkProps {
  position: [number, number, number];
  size: number;
  resolution: number;
  getHeight: (x: number, z: number) => number;
  getBiome: (x: number, z: number, height: number) => BiomeType;
}

export type BiomeType = 'ocean' | 'beach' | 'grassland' | 'forest' | 'mountain' | 'snow';

const BIOME_COLORS: Record<BiomeType, string> = {
  ocean: '#1e40af',
  beach: '#fde047',
  grassland: '#4ade80',
  forest: '#16a34a',
  mountain: '#78716c',
  snow: '#f3f4f6',
};

export default function TerrainChunk({ position, size, resolution, getHeight, getBiome }: TerrainChunkProps) {
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(size, size, resolution - 1, resolution - 1);
    geo.rotateX(-Math.PI / 2);
    
    const vertices = geo.attributes.position.array as Float32Array;
    const colors: number[] = [];
    
    for (let i = 0; i < vertices.length; i += 3) {
      const x = vertices[i] + position[0];
      const z = vertices[i + 2] + position[2];
      const height = getHeight(x, z);
      
      vertices[i + 1] = height;
      
      const biome = getBiome(x, z, height);
      const color = new THREE.Color(BIOME_COLORS[biome]);
      colors.push(color.r, color.g, color.b);
    }
    
    geo.setAttribute('color', new THREE.BufferAttribute(new Float32Array(colors), 3));
    geo.computeVertexNormals();
    
    return geo;
  }, [position, size, resolution, getHeight, getBiome]);

  return (
    <mesh position={position} receiveShadow castShadow>
      <primitive object={geometry} />
      <meshStandardMaterial vertexColors side={THREE.DoubleSide} />
    </mesh>
  );
}
