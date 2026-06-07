import { useGameStore } from '../../stores/gameStore'
import Rock from './Rock'

export default function RocksManager({ playerRef }) {
  const rocks = useGameStore(s => s.rocks)

  return (
    <>
      {rocks.map(rock => (
        <Rock key={rock.id} rock={rock} playerRef={playerRef} />
      ))}
    </>
  )
}
