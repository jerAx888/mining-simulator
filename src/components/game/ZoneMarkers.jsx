import { useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { WORLD_SIZE } from '../../utils/constants'

const SELL_WORLD_POS = new THREE.Vector3(WORLD_SIZE / 2 - 6, 1.5, 0)
const SHOP_WORLD_POS = new THREE.Vector3(-WORLD_SIZE / 2 + 6, 5, 0)

// Floating text meshes using sprites or just 3D text boxes
export function ZoneMarkers() {
  return (
    <>
      {/* Sell zone floating sign */}
      <group position={[WORLD_SIZE / 2 - 6, 4.5, 0]}>
        <mesh>
          <boxGeometry args={[3, 0.8, 0.1]} />
          <meshStandardMaterial color="#00aa00" emissive="#003300" emissiveIntensity={0.5} />
        </mesh>
        {/* Arrow pointing down */}
        <mesh position={[0, -0.7, 0]}>
          <coneGeometry args={[0.3, 0.6, 4]} />
          <meshStandardMaterial color="#FFD700" emissive="#7a5f00" emissiveIntensity={0.6} />
        </mesh>
      </group>

      {/* Sell zone glow ring on ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[WORLD_SIZE / 2 - 6, 0.06, 0]}>
        <ringGeometry args={[4.5, 5.5, 32]} />
        <meshBasicMaterial color="#FFD700" transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>

      {/* Shop zone glow ring on ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-WORLD_SIZE / 2 + 6, 0.06, 0]}>
        <ringGeometry args={[4.5, 5.5, 32]} />
        <meshBasicMaterial color="#8B4513" transparent opacity={0.35} side={THREE.DoubleSide} />
      </mesh>
    </>
  )
}
