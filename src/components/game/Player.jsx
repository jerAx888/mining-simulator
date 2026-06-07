import { useRef, useEffect } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useKeyboard } from '../../hooks/useKeyboard'
import { WORLD_SIZE, SELL_ZONE_RADIUS, SHOP_ZONE_RADIUS } from '../../utils/constants'
import { useGameStore } from '../../stores/gameStore'

const PLAYER_SPEED = 8
const JUMP_FORCE = 12
const GRAVITY = -25
const CAMERA_DISTANCE = 10
const CAMERA_HEIGHT = 5

const SELL_ZONE_POS = new THREE.Vector3(WORLD_SIZE / 2 - 6, 0, 0)
const SHOP_ZONE_POS = new THREE.Vector3(-WORLD_SIZE / 2 + 6, 0, 0)

export default function Player({ playerRef }) {
  const meshRef = useRef()
  const bodyRef = useRef()
  const velocityY = useRef(0)
  const isOnGround = useRef(true)
  const keys = useKeyboard()
  const { camera } = useThree()
  const cameraAngle = useRef(0)
  const prevInSell = useRef(false)
  const prevInShop = useRef(false)

  // Expose position to parent
  useEffect(() => {
    if (playerRef) {
      playerRef.current = bodyRef.current
    }
  }, [playerRef])

  useFrame((state, delta) => {
    if (!bodyRef.current) return

    const pos = bodyRef.current.position
    const dir = new THREE.Vector3()

    // Movement direction relative to camera
    const forward = new THREE.Vector3(
      -Math.sin(cameraAngle.current), 0, -Math.cos(cameraAngle.current)
    )
    const right = new THREE.Vector3(
      Math.cos(cameraAngle.current), 0, -Math.sin(cameraAngle.current)
    )

    const isMoving = keys.current.w || keys.current.s || keys.current.a || keys.current.d ||
      keys.current.ArrowUp || keys.current.ArrowDown

    if (keys.current.w || keys.current.ArrowUp) dir.add(forward)
    if (keys.current.s || keys.current.ArrowDown) dir.sub(forward)
    if (keys.current.a || keys.current.ArrowLeft) dir.sub(right)
    if (keys.current.d || keys.current.ArrowRight) dir.add(right)

    if (dir.lengthSq() > 0) {
      dir.normalize()
      pos.x += dir.x * PLAYER_SPEED * delta
      pos.z += dir.z * PLAYER_SPEED * delta

      // Rotate player body toward movement
      if (meshRef.current) {
        const angle = Math.atan2(dir.x, dir.z)
        meshRef.current.rotation.y = THREE.MathUtils.lerp(
          meshRef.current.rotation.y, angle, 0.15
        )
      }
    }

    // Clamp to world
    const half = WORLD_SIZE / 2 - 1
    pos.x = THREE.MathUtils.clamp(pos.x, -half, half)
    pos.z = THREE.MathUtils.clamp(pos.z, -half, half)

    // Jump
    if (keys.current[' '] && isOnGround.current) {
      velocityY.current = JUMP_FORCE
      isOnGround.current = false
    }

    // Gravity
    velocityY.current += GRAVITY * delta
    pos.y += velocityY.current * delta

    if (pos.y <= 0) {
      pos.y = 0
      velocityY.current = 0
      isOnGround.current = true
    }

    // Camera orbit
    const camX = pos.x + Math.sin(cameraAngle.current) * CAMERA_DISTANCE
    const camZ = pos.z + Math.cos(cameraAngle.current) * CAMERA_DISTANCE
    const camY = pos.y + CAMERA_HEIGHT

    camera.position.lerp(new THREE.Vector3(camX, camY, camZ), 0.1)
    camera.lookAt(pos.x, pos.y + 1.5, pos.z)

    // Zone detection
    const distToSell = pos.distanceTo(SELL_ZONE_POS)
    const inSell = distToSell < SELL_ZONE_RADIUS
    if (inSell && !prevInSell.current) {
      useGameStore.getState().sellAll()
    }
    prevInSell.current = inSell

    const distToShop = pos.distanceTo(SHOP_ZONE_POS)
    const inShop = distToShop < SHOP_ZONE_RADIUS
    if (inShop && !prevInShop.current) {
      useGameStore.getState().setShopOpen(true)
    }
    if (!inShop && prevInShop.current) {
      useGameStore.getState().setShopOpen(false)
    }
    prevInShop.current = inShop
  })

  return (
    <group ref={bodyRef} position={[0, 0, 0]}>
      <group ref={meshRef}>
        {/* Body */}
        <mesh position={[0, 1.0, 0]} castShadow>
          <boxGeometry args={[0.6, 0.9, 0.4]} />
          <meshStandardMaterial color="#4A90D9" />
        </mesh>
        {/* Head */}
        <mesh position={[0, 1.75, 0]} castShadow>
          <boxGeometry args={[0.5, 0.5, 0.5]} />
          <meshStandardMaterial color="#FFCC99" />
        </mesh>
        {/* Left arm */}
        <mesh position={[-0.45, 1.0, 0]} castShadow>
          <boxGeometry args={[0.25, 0.8, 0.25]} />
          <meshStandardMaterial color="#4A90D9" />
        </mesh>
        {/* Right arm */}
        <mesh position={[0.45, 1.0, 0]} castShadow>
          <boxGeometry args={[0.25, 0.8, 0.25]} />
          <meshStandardMaterial color="#4A90D9" />
        </mesh>
        {/* Left leg */}
        <mesh position={[-0.18, 0.35, 0]} castShadow>
          <boxGeometry args={[0.25, 0.7, 0.25]} />
          <meshStandardMaterial color="#2C3E50" />
        </mesh>
        {/* Right leg */}
        <mesh position={[0.18, 0.35, 0]} castShadow>
          <boxGeometry args={[0.25, 0.7, 0.25]} />
          <meshStandardMaterial color="#2C3E50" />
        </mesh>
        {/* Pickaxe */}
        <mesh position={[0.7, 0.9, -0.3]} rotation={[0.5, 0, 0.3]} castShadow>
          <boxGeometry args={[0.08, 0.7, 0.08]} />
          <meshStandardMaterial color="#8B7355" />
        </mesh>
        <mesh position={[0.78, 1.25, -0.2]} rotation={[0, 0, 1.2]} castShadow>
          <boxGeometry args={[0.3, 0.1, 0.08]} />
          <meshStandardMaterial color="#aaa" />
        </mesh>
      </group>
    </group>
  )
}
