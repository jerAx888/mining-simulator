import { useRef, useEffect } from 'react'

export function useKeyboard() {
  const keys = useRef({
    w: false, a: false, s: false, d: false,
    ArrowUp: false, ArrowDown: false, ArrowLeft: false, ArrowRight: false,
    ' ': false,
  })

  useEffect(() => {
    const down = (e) => {
      if (e.key in keys.current) {
        keys.current[e.key] = true
        e.preventDefault()
      }
    }
    const up = (e) => {
      if (e.key in keys.current) {
        keys.current[e.key] = false
      }
    }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
    }
  }, [])

  return keys
}
