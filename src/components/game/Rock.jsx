import { useRef, useState, useCallback } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useGameStore } from '../../stores/gameStore'
import { ROCK_TYPES, MINING_RANGE } from '../../utils/constants'
import { useMining } from '../../hooks/useMining'

const rockGeometries = {
  stone:   <icosahedronGeometry args={[0.6, 0]} />,
  copper:  <dodecahedronGeometry args={[0.65, 0]} />,
  iron:    <octahedronGeometry args={[0.7, 0]} />,
  gold:    <icosahedronGeometry args={[0.75, 1]} />,
  diamond: <octahedronGeometry args={[0.8, 0]} />,
}

export default function Rock({ rock, playerRef }) {
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)
  const { startMining, stopMining } = useMining()

  const def = ROCK_TYPES[rock.type]
  const miningTarget = useGameStore(s => s.miningTarget)
  const miningProgress = useGameStore(s => s.miningProgress)
  const isBeingMined = miningTarget === rock.id

  const checkDistance = useCallback((playerPos) => {
    if (!meshRef.current || !playerPos) return Infinity
    const rockPos = new THREE.Vector3(...rock.position).setY(0.7)
    return playerPos.position.distanceTo(rockPos)
  }, [rock.position])

  useFrame(() => {
    if (!meshRef.current) return
    // Idle bobbing
    if (!isBeingMined) {
      meshRef.current.rotation.y += 0.005
    } else {
      // Shake while mining
      meshRef.current.position.x = rock.position[0] + Math.sin(Date.now() * 0.05) * 0.04
    }

    // Scale pulse on hover
    const targetScale = hovered ? 1.15 : 1.0
    meshRef.current.scale.lerp(
      new THREE.Vector3(targetScale, targetScale, targetScale),
      0.1
    )
  })

  if (!rock.alive) return null

  const handleClick = (e) => {
    e.stopPropagation()
    if (!playerRef?.current) return

    const dist = checkDistance(playerRef.current)
    if (dist > MINING_RANGE) {
      useGameStore.getState().addNotification('Too far away!', '#FF8844')
      return
    }

    if (miningTarget === rock.id) {
      stopMining()
    } else {
      startMining(rock.id, rock.type)
    }
  }

  return (
    <group position={rock.position}>
      <mesh
        ref={meshRef}
        position={[0, 0.7, 0]}
        onClick={handleClick}
        onPointerOver={() => { setHovered(true); document.body.style.cursor = 'pointer' }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = 'default' }}
        castShadow
        receiveShadow
      >
        {rockGeometries[rock.type] || rockGeometries.stone}
        <meshStandardMaterial
          color={def.color}
          emissive={isBeingMined ? def.color : def.emissive}
          emissiveIntensity={isBeingMined ? 0.4 : 0.1}
          roughness={0.7}
          metalness={rock.type === 'iron' || rock.type === 'gold' ? 0.6 : 0.1}
        />
      </mesh>

      {/* Glow ring for rare ores */}
      {(rock.type === 'gold' || rock.type === 'diamond') && (
        <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.8, 1.1, 16]} />
          <meshBasicMaterial
            color={def.color}
            transparent
            opacity={0.25}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {/* Mining progress bar above rock */}
      {isBeingMined && (
        <group position={[0, 1.8, 0]}>
          {/* Background bar */}
          <mesh>
            <boxGeometry args={[1.2, 0.15, 0.05]} />
            <meshBasicMaterial color="#333" />
          </mesh>
          {/* Fill bar */}
          <mesh position={[(-1.2 + 1.2 * miningProgress) / 2 - 0.6 + (1.2 * miningProgress) / 2, 0, 0.03]}>
            <boxGeometry args={[1.2 * miningProgress, 0.13, 0.05]} />
            <meshBasicMaterial color="#FFD700" />
          </mesh>
        </group>
      )}

      {/* Label billboard */}
      {hovered && (
        <group position={[0, 2.1, 0]}>
          <mesh>
            <boxGeometry args={[1.0, 0.3, 0.02]} />
            <meshBasicMaterial color="black" transparent opacity={0.7} />
          </mesh>
        </group>
      )}
    </group>
  )
}
