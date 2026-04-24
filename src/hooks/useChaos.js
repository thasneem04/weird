import { useContext } from 'react'
import { ChaosContext } from '../context/ChaosContext'

function useChaos() {
  const context = useContext(ChaosContext)

  if (!context) {
    throw new Error('useChaos must be used within ChaosProvider')
  }

  return context
}

export default useChaos
