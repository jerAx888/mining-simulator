import { useGameStore } from '../../stores/gameStore'

export default function Notifications() {
  const notifications = useGameStore(s => s.notifications)

  return (
    <div className="fixed top-20 right-4 z-20 pointer-events-none flex flex-col gap-2">
      {notifications.map(n => (
        <div
          key={n.id}
          className="popup-anim hud-panel px-4 py-2 text-sm font-ui font-bold text-right"
          style={{ color: n.color, borderColor: `${n.color}44`, minWidth: '160px' }}
        >
          {n.msg}
        </div>
      ))}
    </div>
  )
}
