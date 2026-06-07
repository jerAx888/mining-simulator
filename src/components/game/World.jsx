import { useMemo } from 'react'
import * as THREE from 'three'
import { WORLD_SIZE, generateTreePositions } from '../../utils/constants'

const SELL_POS = [WORLD_SIZE / 2 - 6, 0, 0]
const SHOP_POS = [-WORLD_SIZE / 2 + 6, 0, 0]

function Tree({ position }) {
  return (
    <group position={position}>
      {/* Trunk */}
      <mesh position={[0, 0.7, 0]} castShadow>
        <cylinderGeometry args={[0.15, 0.2, 1.4, 6]} />
        <meshStandardMaterial color="#5C3D1E" roughness={0.9} />
      </mesh>
      {/* Foliage layers */}
      <mesh position={[0, 1.8, 0]} castShadow>
        <coneGeometry args={[0.9, 1.5, 6]} />
        <meshStandardMaterial color="#2D6A2D" roughness={0.8} />
      </mesh>
      <mesh position={[0, 2.6, 0]} castShadow>
        <coneGeometry args={[0.65, 1.2, 6]} />
        <meshStandardMaterial color="#3A7A3A" roughness={0.8} />
      </mesh>
      <mesh position={[0, 3.2, 0]} castShadow>
        <coneGeometry args={[0.4, 0.9, 6]} />
        <meshStandardMaterial color="#4A9A4A" roughness={0.8} />
      </mesh>
    </group>
  )
}

function SellZone() {
  return (
    <group position={SELL_POS}>
      {/* Platform */}
      <mesh position={[0, 0.05, 0]} receiveShadow>
        <cylinderGeometry args={[5.5, 5.5, 0.1, 24]} />
        <meshStandardMaterial color="#FFD700" emissive="#7a5f00" emissiveIntensity={0.3} />
      </mesh>
      {/* Sign post */}
      <mesh position={[0, 1.5, 0]} castShadow>
        <boxGeometry args={[0.2, 3, 0.2]} />
        <meshStandardMaterial color="#8B7355" />
      </mesh>
      {/* Sign board */}
      <mesh position={[0, 3.2, 0]} castShadow>
        <boxGeometry args={[2.5, 1.0, 0.15]} />
        <meshStandardMaterial color="#228B22" />
      </mesh>
      {/* Coin decorations */}
      {[0, 1, 2, 3, 4, 5].map(i => (
        <mesh
          key={i}
          position={[
            Math.cos(i / 6 * Math.PI * 2) * 3.5,
            0.3,
            Math.sin(i / 6 * Math.PI * 2) * 3.5
          ]}
          castShadow
        >
          <cylinderGeometry args={[0.3, 0.3, 0.1, 12]} />
          <meshStandardMaterial color="#FFD700" metalness={0.8} roughness={0.2} emissive="#7a5f00" emissiveIntensity={0.5} />
        </mesh>
      ))}
    </group>
  )
}

function ShopBuilding() {
  return (
    <group position={SHOP_POS}>
      {/* Floor */}
      <mesh position={[0, 0.1, 0]} receiveShadow>
        <cylinderGeometry args={[5.5, 5.5, 0.2, 24]} />
        <meshStandardMaterial color="#8B6914" />
      </mesh>
      {/* Main building */}
      <mesh position={[0, 2, 0]} castShadow>
        <boxGeometry args={[5, 3.5, 5]} />
        <meshStandardMaterial color="#8B4513" roughness={0.9} />
      </mesh>
      {/* Roof */}
      <mesh position={[0, 4.3, 0]} castShadow>
        <coneGeometry args={[4, 2, 4]} />
        <meshStandardMaterial color="#5C2D00" roughness={0.9} />
      </mesh>
      {/* Door */}
      <mesh position={[0, 1, 2.51]} castShadow>
        <boxGeometry args={[1.2, 2, 0.1]} />
        <meshStandardMaterial color="#3D1F00" />
      </mesh>
      {/* Windows */}
      {[-1.5, 1.5].map((x, i) => (
        <mesh key={i} position={[x, 2.2, 2.51]} castShadow>
          <boxGeometry args={[0.8, 0.8, 0.1]} />
          <meshStandardMaterial color="#87CEEB" transparent opacity={0.6} />
        </mesh>
      ))}
      {/* Sign */}
      <mesh position={[0, 3.8, 2.6]} castShadow>
        <boxGeometry args={[3, 0.8, 0.15]} />
        <meshStandardMaterial color="#1a0a00" />
      </mesh>
      {/* Anvil */}
      <mesh position={[0, 0.5, 3.5]} castShadow>
        <boxGeometry args={[0.8, 0.5, 0.5]} />
        <meshStandardMaterial color="#555" metalness={0.7} />
      </mesh>
    </group>
  )
}

function Fence() {
  const half = WORLD_SIZE / 2
  const postCount = 20
  const posts = []

  for (let i = 0; i < postCount; i++) {
    const t = (i / postCount) * WORLD_SIZE - half
    posts.push(
      <mesh key={`n${i}`} position={[t, 0.5, -half]} castShadow>
        <boxGeometry args={[0.2, 1, 0.2]} />
        <meshStandardMaterial color="#5C3D1E" />
      </mesh>,
      <mesh key={`s${i}`} position={[t, 0.5, half]} castShadow>
        <boxGeometry args={[0.2, 1, 0.2]} />
        <meshStandardMaterial color="#5C3D1E" />
      </mesh>,
      <mesh key={`e${i}`} position={[half, 0.5, t]} castShadow>
        <boxGeometry args={[0.2, 1, 0.2]} />
        <meshStandardMaterial color="#5C3D1E" />
      </mesh>,
      <mesh key={`w${i}`} position={[-half, 0.5, t]} castShadow>
        <boxGeometry args={[0.2, 1, 0.2]} />
        <meshStandardMaterial color="#5C3D1E" />
      </mesh>
    )
  }
  return <group>{posts}</group>
}

export default function World() {
  const treePositions = useMemo(() => generateTreePositions(25), [])

  return (
    <>
      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[WORLD_SIZE, WORLD_SIZE, 20, 20]} />
        <meshStandardMaterial color="#3D7A3D" roughness={0.95} />
      </mesh>

      {/* Ground patches (varied terrain color) */}
      {[...Array(12)].map((_, i) => (
        <mesh
          key={i}
          rotation={[-Math.PI / 2, 0, Math.random() * Math.PI]}
          position={[
            (Math.random() - 0.5) * WORLD_SIZE * 0.8,
            0.01,
            (Math.random() - 0.5) * WORLD_SIZE * 0.8
          ]}
          receiveShadow
        >
          <circleGeometry args={[2 + Math.random() * 4, 8]} />
          <meshStandardMaterial color={Math.random() > 0.5 ? "#5a8a3a" : "#4a6a2a"} />
        </mesh>
      ))}

      {/* Water/pond */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[15, 0.02, 15]}>
        <circleGeometry args={[4, 24]} />
        <meshStandardMaterial color="#1a6fa0" transparent opacity={0.7} metalness={0.5} />
      </mesh>

      {/* Fence perimeter */}
      <Fence />

      {/* Trees */}
      {treePositions.map((pos, i) => (
        <Tree key={i} position={pos} />
      ))}

      {/* Sell Zone */}
      <SellZone />

      {/* Shop Building */}
      <ShopBuilding />

      {/* Ambient rock formations (decorative, not mineable) */}
      {[...Array(8)].map((_, i) => {
        const angle = (i / 8) * Math.PI * 2
        const r = WORLD_SIZE * 0.4
        return (
          <mesh
            key={i}
            position={[Math.cos(angle) * r, 0.4, Math.sin(angle) * r]}
            rotation={[0, Math.random() * Math.PI, 0]}
            castShadow
          >
            <boxGeometry args={[1.5 + Math.random(), 0.8 + Math.random(), 1.2 + Math.random()]} />
            <meshStandardMaterial color="#5a5a5a" roughness={0.95} />
          </mesh>
        )
      })}
    </>
  )
}
