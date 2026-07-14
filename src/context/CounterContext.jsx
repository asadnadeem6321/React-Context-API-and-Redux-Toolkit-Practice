import { createContext, useContext, useMemo, useState } from 'react'

const CounterContext = createContext(null)

export function CounterProvider({ children }) {
  const [count, setCount] = useState(0)
  const [step, setStep] = useState(1)

  const value = useMemo(() => {
    return {
      count,
      step,
      increment: () => setCount((currentCount) => currentCount + step),
      decrement: () => setCount((currentCount) => currentCount - step),
      reset: () => setCount(0),
      setStep,
    }
  }, [count, step])

  return <CounterContext.Provider value={value}>{children}</CounterContext.Provider>
}

export function useCounter() {
  const context = useContext(CounterContext)

  if (!context) {
    throw new Error('useCounter must be used inside a CounterProvider')
  }

  return context
}