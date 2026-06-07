import { useState } from 'react'
import TitleScreen from './components/TitleScreen'
import GameScene from './components/GameScene'

function hasSaveData() {
  try {
    const raw = localStorage.getItem('mining-simulator-save')
    if (!raw) return false
    const data = JSON.parse(raw)
    return data?.state?.coins > 0 || data?.state?.stats?.totalMined > 0
  } catch {
    return false
  }
}

export default function App() {
  const [started, setStarted] = useState(false)

  return (
    <div className="w-screen h-screen overflow-hidden bg-black">
      {!started && (
        <TitleScreen onStart={() => setStarted(true)} hasSave={hasSaveData()} />
      )}
      {started && <GameScene />}
    </div>
  )
}
