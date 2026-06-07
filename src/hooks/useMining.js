import { useRef, useCallback } from 'react'
import { useGameStore } from '../stores/gameStore'
import { ROCK_TYPES } from '../utils/constants'

export function useMining() {
  const miningInterval = useRef(null)
  const store = useGameStore

  const startMining = useCallback((rockId, rockType) => {
    const state = useGameStore.getState()
    if (state.miningTarget === rockId) return

    // Check backpack
    const capacity = state.getBackpackCapacity()
    const count = state.getInventoryCount()
    if (count >= capacity) {
      state.addNotification('⚠ Backpack Full! Go sell!', '#FF4444')
      return
    }

    const def = ROCK_TYPES[rockType]
    const power = state.getMiningPower()
    // Total time = hp / power * 0.5s per hp unit (clamped 0.5s - 4s)
    const totalTime = Math.max(500, Math.min(4000, (def.hp / power) * 200))

    useGameStore.getState().setMiningTarget(rockId)

    let elapsed = 0
    const tick = 50
    if (miningInterval.current) clearInterval(miningInterval.current)

    miningInterval.current = setInterval(() => {
      elapsed += tick
      const progress = Math.min(elapsed / totalTime, 1)
      useGameStore.getState().setMiningProgress(progress)

      if (elapsed >= totalTime) {
        clearInterval(miningInterval.current)
        miningInterval.current = null
        useGameStore.getState().mineRock(rockId)
      }
    }, tick)
  }, [])

  const stopMining = useCallback(() => {
    if (miningInterval.current) {
      clearInterval(miningInterval.current)
      miningInterval.current = null
    }
    useGameStore.getState().setMiningTarget(null)
  }, [])

  return { startMining, stopMining }
}
