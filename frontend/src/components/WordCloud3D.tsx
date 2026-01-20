import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'
import Word from './Word'
import { WordItem } from '../api'

// Fibonacci sphere layout for distributing points on a sphere
function fibonacci_sphere(samples: number, randomize: boolean = false) {
  const points: [number, number, number][] = []
  const golden_ratio = (1 + Math.sqrt(5)) / 2
  const angle_increment = (2 * Math.PI) / golden_ratio

  for (let i = 0; i < samples; i++) {
    const t = i / samples
    const inclination = Math.acos(1 - 2 * t)
    const azimuth = angle_increment * i

    const x = Math.sin(inclination) * Math.cos(azimuth)
    const y = Math.cos(inclination)
    const z = Math.sin(inclination) * Math.sin(azimuth)

    const scale = 4
    points.push([x * scale, y * scale, z * scale])
  }

  return points
}

type WordDataWithPosition = {
  word: string
  position: [number, number, number]
  weight: number
}

type WordCloudSceneProps = {
  items: WordItem[]
  loading: boolean
  error: string | null
}

function WordCloudScene({ items, loading, error }: WordCloudSceneProps) {
  const groupRef = useRef<THREE.Group>(null)

  // Generate placeholder data or use actual items
  const wordData = useMemo<WordDataWithPosition[]>(() => {
    let displayItems: WordItem[] = items
    
    if (!displayItems || displayItems.length === 0) {
      // Placeholder items
      displayItems = [
        { word: 'Article', weight: 1.0 },
        { word: 'Analysis', weight: 0.95 },
        { word: 'Keywords', weight: 0.9 },
        { word: 'Topic', weight: 0.85 },
        { word: 'Cloud', weight: 0.8 },
        { word: 'Enter URL', weight: 0.75 }
      ]
    }

    const positions = fibonacci_sphere(displayItems.length)

    return displayItems.map((item, i) => ({
      word: item.word,
      position: positions[i],
      weight: item.weight,
    }))
  }, [items])

  const maxWeight = Math.max(...wordData.map((w) => w.weight))
  const minWeight = Math.min(...wordData.map((w) => w.weight))

  // Slow rotation animation
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.0005
      groupRef.current.rotation.x += 0.0001
    }
  })

  if (error) {
    return (
      <PerspectiveCamera makeDefault position={[0, 0, 10]} />
    )
  }

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 10]} />
      <OrbitControls
        enablePan={false}
        enableZoom={true}
        enableRotate={true}
        autoRotate={false}
      />
      <group ref={groupRef}>
        {wordData.map((data, i) => (
          <Word
            key={i}
            word={data.word}
            position={data.position}
            weight={data.weight}
            maxWeight={maxWeight}
            minWeight={minWeight}
          />
        ))}
      </group>
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={0.5} />
    </>
  )
}

type Props = {
  items: WordItem[]
  loading?: boolean
  error?: string | null
}

export default function WordCloud3D({ items, loading = false, error = null }: Props) {
  return (
    <div className="canvas-container">
      {error && (
        <div className="error-overlay">
          Error: {error}
        </div>
      )}
      {loading && (
        <div className="loading-indicator">
          <div className="spinner"></div>
          Analyzing article...
        </div>
      )}
      <Canvas style={{ width: '100%', height: '100%' }}>
        <WordCloudScene items={items} loading={loading} error={error} />
      </Canvas>
    </div>
  )
}
