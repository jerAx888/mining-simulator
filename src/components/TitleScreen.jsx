import { useState, useEffect } from 'react'

const ROCK_TYPES_PREVIEW = [
  { name: 'Stone',   color: '#aaa',    chance: '50%', value: '5¢'   },
  { name: 'Copper',  color: '#B87333', chance: '25%', value: '15¢'  },
  { name: 'Iron',    color: '#C0C0C0', chance: '15%', value: '50¢'  },
  { name: 'Gold',    color: '#FFD700', chance: '8%',  value: '150¢' },
  { name: 'Diamond', color: '#00FFFF', chance: '2%',  value: '500¢' },
]

export default function TitleScreen({ onStart, hasSave }) {
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    const t = setTimeout(() => setPhase(1), 100)
    return () => clearTimeout(t)
  }, [])

  return (
    <div
      className="fixed inset-0 flex flex-col items-center justify-center z-50 overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 60% 40%, #1a3a1a 0%, #0a1a0a 60%, #000 100%)',
      }}
    >
      {/* Floating particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full opacity-30"
            style={{
              width: 2 + Math.random() * 4,
              height: 2 + Math.random() * 4,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: ['#FFD700', '#00FFFF', '#B87333', '#aaa'][i % 4],
              animation: `float-particle ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes float-particle {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.15; }
          50% { transform: translateY(-30px) scale(1.3); opacity: 0.5; }
        }
        @keyframes title-glow {
          0%, 100% { text-shadow: 0 0 20px #FFD700, 0 0 40px #FFD700aa; }
          50% { text-shadow: 0 0 40px #FFD700, 0 0 80px #FFD700aa, 0 0 120px #FFD70055; }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Title */}
      <div
        className="text-center mb-2"
        style={{ animation: 'slide-up 0.6s ease forwards' }}
      >
        <div className="text-5xl mb-2" style={{
          fontFamily: '"Press Start 2P", monospace',
          color: '#FFD700',
          animation: 'title-glow 2s ease-in-out infinite',
          lineHeight: 1.3,
        }}>
          ⛏ MINING
        </div>
        <div className="text-5xl" style={{
          fontFamily: '"Press Start 2P", monospace',
          color: '#FFD700',
          animation: 'title-glow 2s ease-in-out infinite 0.3s',
          lineHeight: 1.3,
        }}>
          SIMULATOR
        </div>
        <div className="text-gray-400 text-sm font-ui mt-3 tracking-widest uppercase">
          3D Edition
        </div>
      </div>

      {/* Rock type preview */}
      <div
        className="flex gap-3 mt-8 mb-8 flex-wrap justify-center"
        style={{ animation: 'slide-up 0.6s ease 0.3s both' }}
      >
        {ROCK_TYPES_PREVIEW.map(r => (
          <div
            key={r.name}
            className="hud-panel px-3 py-2 text-center min-w-[80px] rounded-lg"
            style={{ borderColor: `${r.color}44` }}
          >
            <div className="text-xs font-ui font-bold" style={{ color: r.color }}>{r.name}</div>
            <div className="text-gray-400 text-xs font-ui">{r.chance}</div>
            <div className="text-yellow-400 text-xs font-ui font-bold">{r.value}</div>
          </div>
        ))}
      </div>

      {/* Buttons */}
      <div
        className="flex flex-col gap-3 items-center"
        style={{ animation: 'slide-up 0.6s ease 0.5s both' }}
      >
        <button
          className="px-12 py-4 rounded-lg font-bold text-xl font-ui transition-all hover:scale-105 active:scale-95 pulse-gold pointer-events-auto"
          style={{
            background: 'linear-gradient(135deg, #FFD700, #FF8C00)',
            color: '#000',
            border: '2px solid #FFD700',
            cursor: 'pointer',
          }}
          onClick={onStart}
        >
          {hasSave ? '▶ CONTINUE' : '▶ START MINING'}
        </button>

        {hasSave && (
          <button
            className="px-6 py-2 rounded font-ui text-sm text-gray-400 hover:text-red-400 transition-colors pointer-events-auto border border-gray-700 hover:border-red-800"
            style={{ cursor: 'pointer' }}
            onClick={() => {
              if (confirm('Reset all progress?')) {
                localStorage.removeItem('mining-simulator-save')
                window.location.reload()
              }
            }}
          >
            🗑 Reset Save
          </button>
        )}
      </div>

      {/* Controls hint */}
      <div
        className="absolute bottom-8 text-gray-500 text-xs font-ui text-center"
        style={{ animation: 'slide-up 0.6s ease 0.7s both' }}
      >
        WASD: Move &nbsp;|&nbsp; Space: Jump &nbsp;|&nbsp; Click rocks to mine
        <br />Walk into zones to sell / upgrade
      </div>
    </div>
  )
}
