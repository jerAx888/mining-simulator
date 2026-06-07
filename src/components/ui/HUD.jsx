import { useGameStore } from '../../stores/gameStore'
import { ROCK_TYPES, UPGRADE_DEFS } from '../../utils/constants'

const rarityColors = {
  stone: '#aaa',
  copper: '#B87333',
  iron: '#C0C0C0',
  gold: '#FFD700',
  diamond: '#00FFFF',
}

function formatTime(seconds) {
  const h = Math.floor(seconds / 3600)
  const m = Math.floor((seconds % 3600) / 60)
  const s = seconds % 60
  if (h > 0) return `${h}h ${m}m`
  if (m > 0) return `${m}m ${s}s`
  return `${s}s`
}

export default function HUD() {
  const coins = useGameStore(s => s.coins)
  const inventory = useGameStore(s => s.inventory)
  const miningPowerLevel = useGameStore(s => s.miningPowerLevel)
  const backpackLevel = useGameStore(s => s.backpackLevel)
  const miningTarget = useGameStore(s => s.miningTarget)
  const miningProgress = useGameStore(s => s.miningProgress)
  const stats = useGameStore(s => s.stats)
  const rocks = useGameStore(s => s.rocks)

  const miningPower = UPGRADE_DEFS.miningPower.levels[miningPowerLevel].value
  const backpackCap = UPGRADE_DEFS.backpack.levels[backpackLevel].value
  const invCount = Object.values(inventory).reduce((a, b) => a + b, 0)
  const backpackPct = invCount / backpackCap

  const targetRock = miningTarget !== null ? rocks.find(r => r.id === miningTarget) : null
  const targetType = targetRock ? ROCK_TYPES[targetRock.type] : null

  return (
    <div className="fixed inset-0 pointer-events-none select-none z-10">

      {/* Top Left - Main Stats */}
      <div className="absolute top-4 left-4 hud-panel p-3 min-w-[200px]">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-2xl">💰</span>
          <span className="text-yellow-400 font-bold text-xl font-ui">{coins.toLocaleString()}</span>
        </div>

        {/* Backpack */}
        <div className="mb-2">
          <div className="flex justify-between text-xs mb-1 font-ui text-gray-300">
            <span>🎒 Backpack</span>
            <span className={backpackPct >= 1 ? 'text-red-400 font-bold' : 'text-white'}>
              {invCount}/{backpackCap}
            </span>
          </div>
          <div className="w-full bg-gray-800 rounded h-2 overflow-hidden">
            <div
              className="h-2 rounded transition-all duration-300"
              style={{
                width: `${Math.min(backpackPct * 100, 100)}%`,
                background: backpackPct >= 1 ? '#ef4444' : backpackPct >= 0.8 ? '#f97316' : '#22c55e'
              }}
            />
          </div>
        </div>

        {/* Mining Power */}
        <div className="flex items-center gap-2 text-xs font-ui">
          <span className="text-orange-400">⚡ Power:</span>
          <span className="text-white font-bold">{miningPower}x</span>
          <span className="text-gray-400">(Lv{miningPowerLevel + 1})</span>
        </div>
      </div>

      {/* Top Right - Mining progress */}
      {targetRock && targetType && (
        <div className="absolute top-4 right-4 hud-panel p-3 min-w-[220px]">
          <div className="text-xs font-ui text-gray-400 mb-1">Mining:</div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 rounded-full" style={{ background: targetType.color }} />
            <span className="font-bold font-ui" style={{ color: targetType.color }}>
              {targetType.name}
            </span>
            <span className="text-gray-400 text-xs">+{targetType.value}¢</span>
          </div>
          <div className="w-full bg-gray-800 rounded h-3 overflow-hidden">
            <div
              className="h-3 rounded transition-all duration-75"
              style={{
                width: `${miningProgress * 100}%`,
                background: `linear-gradient(90deg, ${targetType.color}88, ${targetType.color})`,
                boxShadow: `0 0 6px ${targetType.color}88`
              }}
            />
          </div>
          <div className="text-right text-xs text-gray-400 mt-1 font-ui">
            {Math.round(miningProgress * 100)}%
          </div>
        </div>
      )}

      {/* Bottom Left - Inventory */}
      <div className="absolute bottom-4 left-4 hud-panel p-3 min-w-[180px]">
        <div className="text-xs text-gray-400 font-ui mb-2 uppercase tracking-wider">Inventory</div>
        {Object.keys(ROCK_TYPES).map(type => {
          const count = inventory[type] || 0
          if (count === 0) return null
          const def = ROCK_TYPES[type]
          return (
            <div key={type} className="flex justify-between items-center text-sm font-ui py-0.5">
              <span style={{ color: def.color }}>{def.name}</span>
              <span className="text-white font-bold">x{count}</span>
            </div>
          )
        })}
        {invCount === 0 && (
          <div className="text-gray-500 text-xs font-ui">Empty</div>
        )}
        {invCount > 0 && (
          <div className="border-t border-gray-700 mt-2 pt-2 text-xs font-ui">
            <span className="text-gray-400">Value: </span>
            <span className="text-yellow-400 font-bold">
              {Object.entries(inventory).reduce((a, [k, v]) => a + (ROCK_TYPES[k]?.value || 0) * v, 0)}¢
            </span>
          </div>
        )}
      </div>

      {/* Bottom Right - Stats */}
      <div className="absolute bottom-4 right-4 hud-panel p-3 min-w-[160px]">
        <div className="text-xs text-gray-400 font-ui mb-2 uppercase tracking-wider">Statistics</div>
        <div className="space-y-1 text-xs font-ui">
          <div className="flex justify-between">
            <span className="text-gray-400">Mined:</span>
            <span className="text-white">{stats.totalMined}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Earned:</span>
            <span className="text-yellow-400">{stats.totalCoinsEarned.toLocaleString()}¢</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Time:</span>
            <span className="text-white">{formatTime(stats.playTimeSeconds)}</span>
          </div>
        </div>
      </div>

      {/* Backpack full warning */}
      {backpackPct >= 1 && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
          <div className="bg-red-900/90 border border-red-500 rounded-lg px-6 py-3 text-center animate-pulse">
            <div className="text-red-300 font-bold text-lg font-ui">⚠ BACKPACK FULL</div>
            <div className="text-red-400 text-sm font-ui mt-1">Go to the SELL ZONE →</div>
          </div>
        </div>
      )}

      {/* Controls hint */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 hud-panel px-4 py-2">
        <div className="text-gray-400 text-xs font-ui text-center">
          WASD / Arrows: Move &nbsp;|&nbsp; Space: Jump &nbsp;|&nbsp; Click Rock: Mine
          &nbsp;|&nbsp; 🟡 Sell Zone: Auto-sell &nbsp;|&nbsp; 🏠 Shop: Upgrades
        </div>
      </div>
    </div>
  )
}
