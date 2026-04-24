import { useState } from 'react'

function useFirstVisit(key = 'weird-ui-chaos-visited') {
  const [isFirstVisit] = useState(() => {
    if (typeof window === 'undefined') {
      return false
    }

    const existing = window.localStorage.getItem(key)
    if (existing) {
      return false
    }

    window.localStorage.setItem(key, 'true')
    return true
  })

  return isFirstVisit
}

export default useFirstVisit
