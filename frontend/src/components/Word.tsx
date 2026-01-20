import React, { useRef, useState } from 'react'
import { Text } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

type WordProps = {
  word: string
  position: [number, number, number]
  weight: number
  maxWeight: number
  minWeight: number
}

export default function Word({
  word,
  position,
  weight,
  maxWeight,
  minWeight,
}: WordProps) {
  const meshRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  // Calculate normalized weight between 0 and 1
  const normalizedWeight =
    maxWeight === minWeight
      ? 0.5
      : (weight - minWeight) / (maxWeight - minWeight)

  // Map weight to font size (1 to 3)
  const fontSize = 0.5 + normalizedWeight * 1.5

  // Map weight to color (blue to red gradient)
  const color = new THREE.Color()
  color.setHSL(0.6 * (1 - normalizedWeight), 1, 0.5)

  // Opacity based on weight
  const opacity = 0.6 + normalizedWeight * 0.4

  // Scale when hovered
  const scale = hovered ? 1.3 : 1

  // Small rotation for visual interest
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.001
    }
  })

  return (
    <group
      ref={meshRef}
      position={position}
      scale={scale}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <Text
        fontSize={fontSize}
        color={color}
        anchorX="center"
        anchorY="middle"
        maxWidth={200}
        textAlign="center"
      >
        {word}
      </Text>
    </group>
  )
}
