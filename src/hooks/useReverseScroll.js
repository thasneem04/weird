import { useEffect } from 'react'

function useReverseScroll(enabled) {
  useEffect(() => {
    if (!enabled) {
      return undefined
    }

    let locked = false

    const handleWheel = (event) => {
      event.preventDefault()
      if (locked) {
        return
      }

      locked = true
      window.scrollBy({
        top: -event.deltaY,
        behavior: 'auto',
      })

      window.setTimeout(() => {
        locked = false
      }, 16)
    }

    window.addEventListener('wheel', handleWheel, { passive: false })
    return () => window.removeEventListener('wheel', handleWheel)
  }, [enabled])
}

export default useReverseScroll
