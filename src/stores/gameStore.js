import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import {
  ROCK_TYPES,
  UPGRADE_DEFS,
  ROCK_COUNT,
  ROCK_RESPAWN_TIME,
  pickRockType,
  generateRockPositions,
} from '../utils/constants'

const initialPositions = generateRockPositions(ROCK_COUNT)

function buildInitialRocks() {
  return initialPositions.map((pos, i) => ({
    id: i,
    position: pos,
    type: pickRockType(),
    alive: true,
    currentHp: null, // null = full hp (loaded lazily from type)
    respawnAt: null,
  }))
}

export const useGameStore = create(
  persist(
    (set, get) => ({
      // Economy
      coins: 0,

      // Upgrades (indices into levels array)
      miningPowerLevel: 0,
      backpackLevel: 0,

      // Inventory: { stone: n, copper: n, ... }
      inventory: {},

      // Stats
      stats: {
        totalMined: 0,
        totalCoinsEarned: 0,
        playTimeSeconds: 0,
      },

      // Runtime (not persisted)
      rocks: buildInitialRocks(),
      notifications: [],
      miningTarget: null, // rock id currently being mined
      miningProgress: 0,  // 0..1
      shopOpen: false,

      // Derived helpers
      getMiningPower() {
        return UPGRADE_DEFS.miningPower.levels[get().miningPowerLevel].value
      },
      getBackpackCapacity() {
        return UPGRADE_DEFS.backpack.levels[get().backpackLevel].value
      },
      getInventoryCount() {
        return Object.values(get().inventory).reduce((a, b) => a + b, 0)
      },
      getInventoryValue() {
        let total = 0
        const inv = get().inventory
        for (const [type, count] of Object.entries(inv)) {
          total += (ROCK_TYPES[type]?.value ?? 0) * count
        }
        return total
      },

      // Actions
      addNotification(msg, color = '#FFD700') {
        const id = Date.now() + Math.random()
        set(s => ({ notifications: [...s.notifications, { id, msg, color }] }))
        setTimeout(() => {
          set(s => ({ notifications: s.notifications.filter(n => n.id !== id) }))
        }, 2000)
      },

      setMiningTarget(rockId) {
        set({ miningTarget: rockId, miningProgress: 0 })
      },

      setMiningProgress(p) {
        set({ miningProgress: p })
      },

      mineRock(rockId) {
        const { rocks, inventory, stats, getMiningPower, getBackpackCapacity, getInventoryCount, addNotification } = get()
        const rock = rocks.find(r => r.id === rockId)
        if (!rock || !rock.alive) return

        const def = ROCK_TYPES[rock.type]
        const capacity = getBackpackCapacity()
        const count = getInventoryCount()

        if (count >= capacity) {
          addNotification('⚠ Backpack Full! Sell your resources!', '#FF4444')
          return
        }

        // Add to inventory
        const newInventory = { ...inventory, [rock.type]: (inventory[rock.type] || 0) + 1 }

        // Kill rock, schedule respawn
        const newRocks = rocks.map(r =>
          r.id === rockId
            ? { ...r, alive: false, currentHp: null, respawnAt: Date.now() + ROCK_RESPAWN_TIME }
            : r
        )

        const newStats = {
          ...stats,
          totalMined: stats.totalMined + 1,
        }

        set({ rocks: newRocks, inventory: newInventory, stats: newStats, miningTarget: null, miningProgress: 0 })
        addNotification(`+1 ${def.name} (${def.value}¢)`, def.color)

        // Schedule respawn
        setTimeout(() => {
          set(s => ({
            rocks: s.rocks.map(r =>
              r.id === rockId
                ? { ...r, alive: true, type: pickRockType(), respawnAt: null }
                : r
            )
          }))
        }, ROCK_RESPAWN_TIME)
      },

      sellAll() {
        const { inventory, coins, stats, addNotification, getInventoryValue } = get()
        const value = getInventoryValue()
        if (value === 0) {
          addNotification('Nothing to sell!', '#888')
          return
        }
        const newStats = {
          ...stats,
          totalCoinsEarned: stats.totalCoinsEarned + value,
        }
        set({ coins: coins + value, inventory: {}, stats: newStats })
        addNotification(`💰 Sold for ${value} coins!`, '#FFD700')
      },

      buyUpgrade(upgradeKey) {
        const { coins, miningPowerLevel, backpackLevel, addNotification } = get()
        const def = UPGRADE_DEFS[upgradeKey]
        const currentLevel = upgradeKey === 'miningPower' ? miningPowerLevel : backpackLevel
        const nextLevel = currentLevel + 1

        if (nextLevel >= def.levels.length) {
          addNotification('Already max level!', '#888')
          return
        }

        const cost = def.levels[nextLevel].cost
        if (coins < cost) {
          addNotification(`Need ${cost - coins} more coins!`, '#FF4444')
          return
        }

        const newCoins = coins - cost
        if (upgradeKey === 'miningPower') {
          set({ coins: newCoins, miningPowerLevel: nextLevel })
          addNotification(`⚡ Mining Power upgraded to Level ${nextLevel + 1}!`, '#00FF88')
        } else {
          set({ coins: newCoins, backpackLevel: nextLevel })
          addNotification(`🎒 Backpack upgraded to ${def.levels[nextLevel].value} slots!`, '#00FF88')
        }
      },

      setShopOpen(open) {
        set({ shopOpen: open })
      },

      tickPlayTime() {
        set(s => ({
          stats: { ...s.stats, playTimeSeconds: s.stats.playTimeSeconds + 1 }
        }))
      },

      resetGame() {
        set({
          coins: 0,
          miningPowerLevel: 0,
          backpackLevel: 0,
          inventory: {},
          stats: { totalMined: 0, totalCoinsEarned: 0, playTimeSeconds: 0 },
          rocks: buildInitialRocks(),
          notifications: [],
          miningTarget: null,
          miningProgress: 0,
          shopOpen: false,
        })
      },
    }),
    {
      name: 'mining-simulator-save',
      partialize: (state) => ({
        coins: state.coins,
        miningPowerLevel: state.miningPowerLevel,
        backpackLevel: state.backpackLevel,
        inventory: state.inventory,
        stats: state.stats,
      }),
    }
  )
)
