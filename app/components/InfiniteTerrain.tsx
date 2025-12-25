'use client';

import { useMemo, useCallback, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { createNoise2D } from 'simplex-noise';
import TerrainChunk, { BiomeType } from './TerrainChunk';

const CHUNK_SIZE = 50;
const RESOLUTION = 64;
const VIEW_DISTANCE = 2;

export default function InfiniteTerrain() {
  const { camera } = useThree();
  const [visibleChunks, setVisibleChunks] = useState<Set<string>>(new Set());
  const noise2D = useMemo(() => createNoise2D(), []);
  
  const getHeight = useMemo(() => {
    return (x: number, z: number): number => {
      let height = 0;
      let amplitude = 15;
      let frequency = 0.005;
      
      for (let octave = 0; octave < 5; octave++) {
        const sampleX = x * frequency;
        const sampleZ = z * frequency;
        const noiseValue = noise2D(sampleX, sampleZ);
        height += noiseValue * amplitude;
        
        amplitude *= 0.5;
        frequency *= 2;
      }
      
      return height;
    };
  }, [noise2D]);

  const getBiome = useMemo(() => {
    return (x: number, z: number, height: number): BiomeType => {
      const moisture = noise2D(x * 0.003, z * 0.003);
      const temperature = noise2D(x * 0.002 + 1000, z * 0.002 + 1000);
      
      if (height < -5) return 'ocean';
      if (height < 0) return 'beach';
      if (height > 20) return 'snow';
      if (height > 15) return 'mountain';
      
      if (moisture > 0.2 && temperature > 0) {
        return 'forest';
      }
      
      return 'grassland';
    };
  }, [noise2D]);

  const updateVisibleChunks = useCallback(() => {
    const cameraChunkX = Math.floor(camera.position.x / CHUNK_SIZE);
    const cameraChunkZ = Math.floor(camera.position.z / CHUNK_SIZE);
    
    const newVisibleChunks = new Set<string>();
    
    for (let offsetX = -VIEW_DISTANCE; offsetX <= VIEW_DISTANCE; offsetX++) {
      for (let offsetZ = -VIEW_DISTANCE; offsetZ <= VIEW_DISTANCE; offsetZ++) {
        const chunkX = cameraChunkX + offsetX;
        const chunkZ = cameraChunkZ + offsetZ;
        const key = `${chunkX},${chunkZ}`;
        newVisibleChunks.add(key);
      }
    }
    
    setVisibleChunks(newVisibleChunks);
  }, [camera.position.x, camera.position.z]);

  useFrame(() => {
    updateVisibleChunks();
  });

  const chunks = useMemo(() => {
    return Array.from(visibleChunks).map((key) => {
      const [x, z] = key.split(',').map(Number);
      const position: [number, number, number] = [
        x * CHUNK_SIZE + CHUNK_SIZE / 2,
        0,
        z * CHUNK_SIZE + CHUNK_SIZE / 2,
      ];
      
      return (
        <TerrainChunk
          key={key}
          position={position}
          size={CHUNK_SIZE}
          resolution={RESOLUTION}
          getHeight={getHeight}
          getBiome={getBiome}
        />
      );
    });
  }, [visibleChunks, getHeight, getBiome]);

  return <>{chunks}</>;
}
