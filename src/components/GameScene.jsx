import { Canvas } from '@react-three/fiber'
import { useRef, useEffect } from 'react'
import { Sky } from '@react-three/drei'
import Player from './game/Player'
import World from './game/World'
import RocksManager from './game/RocksManager'
import Lighting from './game/Lighting'
import { ZoneMarkers } from './game/ZoneMarkers'
import HUD from './ui/HUD'
import ShopUI from './ui/ShopUI'
import Notifications from './ui/Notifications'
import { useGameStore } from '../stores/gameStore'

function SceneContent({ playerRef }) {
  return (
    <>
      <Lighting />
      <Sky sunPosition={[100, 40, 100]} />
      <World />
      <ZoneMarkers />
      <RocksManager playerRef={playerRef} />
      <Player playerRef={playerRef} />
    </>
  )
}

export default function GameScene() {
  const playerRef = useRef()
  const tickPlayTime = useGameStore(s => s.tickPlayTime)

  // Playtime timer
  useEffect(() => {
    const interval = setInterval(tickPlayTime, 1000)
    return () => clearInterval(interval)
  }, [tickPlayTime])

  return (
    <div className="w-full h-full relative">
      <Canvas
        shadows
        camera={{ fov: 60, near: 0.1, far: 150, position: [0, 8, 12] }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        performance={{ min: 0.5 }}
        style={{ background: '#87CEEB' }}
      >
        <SceneContent playerRef={playerRef} />
      </Canvas>

      {/* 2D UI overlays */}
      <HUD />
      <Notifications />
      <ShopUI />

      {/* Zone labels overlay */}
      <div className="fixed pointer-events-none z-10 select-none">
        <div
          className="absolute font-ui font-bold text-sm text-center"
          style={{
            top: '5%', right: '5%',
            background: 'rgba(0,0,0,0.6)',
            border: '1px solid #FFD700',
            color: '#FFD700',
            padding: '4px 10px',
            borderRadius: '6px',
          }}
        >
          💰 SELL ZONE →
        </div>
        <div
          className="absolute font-ui font-bold text-sm text-center"
          style={{
            top: '5%', left: '5%',
            background: 'rgba(0,0,0,0.6)',
            border: '1px solid #8B4513',
            color: '#cd853f',
            padding: '4px 10px',
            borderRadius: '6px',
          }}
        >
          ← 🏪 SHOP
        </div>
      </div>
    </div>
  )
}
