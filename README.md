# Infinite Terrain Generator with Biomes

A Next.js project featuring infinitely generating terrain with multiple biomes using Three.js and React Three Fiber.

## Features

- **Infinite Terrain Generation**: Procedurally generated terrain that loads chunks dynamically based on camera position
- **Multiple Biomes**: Six distinct biomes with different colors and characteristics:
  - Ocean (deep blue)
  - Beach (sandy yellow)
  - Grassland (light green)
  - Forest (dark green)
  - Mountain (gray)
  - Snow (white)
- **Realistic Height Maps**: Multi-octave Simplex noise for natural-looking terrain
- **Dynamic Chunk Loading**: Terrain chunks are generated and loaded as you move through the world
- **Interactive Camera**: OrbitControls for exploring the terrain
- **Real-time Lighting**: Directional light with shadows and ambient lighting
- **Sky Rendering**: Realistic sky with sun position

## Technology Stack

- **Next.js 16**: React framework for production
- **React Three Fiber**: React renderer for Three.js
- **Three.js**: 3D graphics library
- **@react-three/drei**: Useful helpers for React Three Fiber
- **Simplex Noise**: Noise generation for procedural terrain
- **TypeScript**: Type-safe development

## Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## How It Works

### Terrain Generation

The terrain is generated using multi-octave Simplex noise, which creates natural-looking height variations. Five octaves are combined with decreasing amplitude and increasing frequency to create both large-scale features and fine details.

### Biome System

Biomes are determined by three factors:
1. **Height**: Primary determinant (ocean, beach, mountain, snow based on elevation)
2. **Moisture**: Secondary noise layer affecting vegetation
3. **Temperature**: Another noise layer affecting biome distribution

### Chunk System

The terrain is divided into chunks (50x50 units each). As the camera moves, chunks within the view distance are generated and rendered, while distant chunks are removed from memory. This allows for infinite exploration without performance degradation.

## Controls

- **Left Click + Drag**: Rotate camera
- **Right Click + Drag**: Pan camera
- **Scroll Wheel**: Zoom in/out

## Configuration

You can adjust terrain parameters in `/app/components/InfiniteTerrain.tsx`:

- `CHUNK_SIZE`: Size of each terrain chunk (default: 50)
- `RESOLUTION`: Vertices per chunk side (default: 64)
- `VIEW_DISTANCE`: How many chunks to render in each direction (default: 2)

## Project Structure

```
app/
├── components/
│   ├── Scene.tsx            # Main 3D scene setup
│   ├── InfiniteTerrain.tsx  # Infinite terrain chunk manager
│   └── TerrainChunk.tsx     # Individual terrain chunk component
├── page.tsx                 # Main page with dynamic import
└── ...
```

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
