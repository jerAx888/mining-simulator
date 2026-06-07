import { useGameStore } from '../../stores/gameStore'
import { UPGRADE_DEFS } from '../../utils/constants'

function UpgradeCard({ upgradeKey }) {
  const coins = useGameStore(s => s.coins)
  const miningPowerLevel = useGameStore(s => s.miningPowerLevel)
  const backpackLevel = useGameStore(s => s.backpackLevel)
  const buyUpgrade = useGameStore(s => s.buyUpgrade)

  const def = UPGRADE_DEFS[upgradeKey]
  const currentLevel = upgradeKey === 'miningPower' ? miningPowerLevel : backpackLevel
  const nextLevel = currentLevel + 1
  const isMaxed = nextLevel >= def.levels.length
  const nextCost = isMaxed ? null : def.levels[nextLevel].cost
  const canAfford = nextCost !== null && coins >= nextCost

  const icon = upgradeKey === 'miningPower' ? '⚡' : '🎒'

  return (
    <div className="hud-panel p-4 rounded-lg border border-gray-700">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-2xl">{icon}</span>
        <div>
          <div className="text-white font-bold font-ui text-base">{def.name}</div>
          <div className="text-gray-400 text-xs font-ui">
            Current: {def.levels[currentLevel].label}
          </div>
        </div>
      </div>

      {/* Level progress dots */}
      <div className="flex gap-1 mb-3">
        {def.levels.map((lvl, i) => (
          <div
            key={i}
            className="flex-1 h-1.5 rounded-full"
            style={{ background: i <= currentLevel ? '#FFD700' : '#333' }}
          />
        ))}
      </div>

      {isMaxed ? (
        <div className="text-center text-green-400 text-sm font-ui py-2 border border-green-800 rounded bg-green-950/40">
          ✓ MAX LEVEL
        </div>
      ) : (
        <button
          className="w-full py-2 rounded font-ui font-bold text-sm transition-all"
          style={{
            background: canAfford ? '#FFD700' : '#333',
            color: canAfford ? '#000' : '#666',
            cursor: canAfford ? 'pointer' : 'not-allowed',
            border: canAfford ? '1px solid #FFD700' : '1px solid #555',
          }}
          onClick={() => buyUpgrade(upgradeKey)}
        >
          Upgrade → {def.levels[nextLevel].label}
          <span className="block text-xs opacity-75">Cost: {nextCost.toLocaleString()} coins</span>
        </button>
      )}
    </div>
  )
}

export default function ShopUI() {
  const shopOpen = useGameStore(s => s.shopOpen)
  const setShopOpen = useGameStore(s => s.setShopOpen)
  const coins = useGameStore(s => s.coins)

  if (!shopOpen) return null

  return (
    <div
      className="fixed inset-0 z-30 flex items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}
      onClick={e => { if (e.target === e.currentTarget) setShopOpen(false) }}
    >
      <div className="hud-panel rounded-xl p-6 w-full max-w-md mx-4 border border-yellow-900/50">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h2 className="text-yellow-400 font-bold text-xl font-ui">🏪 Upgrade Shop</h2>
            <p className="text-gray-400 text-sm font-ui mt-0.5">
              Balance: <span className="text-yellow-400 font-bold">{coins.toLocaleString()} coins</span>
            </p>
          </div>
          <button
            className="text-gray-400 hover:text-white text-2xl leading-none transition-colors pointer-events-auto"
            onClick={() => setShopOpen(false)}
          >
            ×
          </button>
        </div>

        {/* Upgrades */}
        <div className="space-y-3 pointer-events-auto">
          <UpgradeCard upgradeKey="miningPower" />
          <UpgradeCard upgradeKey="backpack" />
        </div>

        {/* Footer tip */}
        <div className="mt-4 text-center text-gray-500 text-xs font-ui">
          Walk into the shop building to reopen this menu
        </div>
      </div>
    </div>
  )
}
