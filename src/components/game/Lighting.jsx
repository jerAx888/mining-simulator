export default function Lighting() {
  return (
    <>
      <ambientLight intensity={0.6} color="#b0d0ff" />
      <directionalLight
        position={[30, 40, 20]}
        intensity={1.4}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={150}
        shadow-camera-left={-50}
        shadow-camera-right={50}
        shadow-camera-top={50}
        shadow-camera-bottom={-50}
        color="#fff5e0"
      />
      <directionalLight position={[-20, 15, -20]} intensity={0.3} color="#8090ff" />
      {/* Sky color */}
      <color attach="background" args={['#87CEEB']} />
      {/* Fog */}
      <fog attach="fog" args={['#87CEEB', 40, 90]} />
    </>
  )
}
