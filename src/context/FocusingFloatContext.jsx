import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FocusingDemo from '../components/FocusingDemo'

const FocusingFloatContext = createContext(null)

export function FocusingFloatProvider({ children }) {
  const navigate = useNavigate()
  const [compact, setCompactState] = useState(true)
  const [expandRequestId, setExpandRequestId] = useState(0)

  const setCompact = useCallback(
    (next) => {
      setCompactState((prev) => {
        const value = typeof next === 'function' ? next(prev) : next
        return value
      })
      const resolved = typeof next === 'function' ? next(compact) : next
      if (!resolved) {
        setExpandRequestId((id) => id + 1)
        if (typeof window !== 'undefined' && window.location.pathname !== '/') {
          navigate('/')
        }
      }
    },
    [compact, navigate],
  )

  const value = useMemo(
    () => ({
      compact,
      setCompact,
      expandRequestId,
    }),
    [compact, setCompact, expandRequestId],
  )

  return (
    <FocusingFloatContext.Provider value={value}>
      {children}
      <FocusingDemo
        compact={compact}
        onCompactChange={setCompact}
        showModeToggle
        embedSlotId="wm-focusing-embed"
      />
    </FocusingFloatContext.Provider>
  )
}

export function useFocusingFloat() {
  const ctx = useContext(FocusingFloatContext)
  if (!ctx) {
    throw new Error('useFocusingFloat must be used within FocusingFloatProvider')
  }
  return ctx
}
