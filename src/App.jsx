import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { CounterProvider, useCounter } from './context/CounterContext'
import { addByAmount, decrement, increment, reset } from './features/counter/counterSlice'
import { clearProfile, fetchProfile } from './features/profile/profileSlice'

function CounterCard() {
  const { count, step, increment, decrement, reset, setStep } = useCounter()

  return (
    <section className="card">
      <p className="eyebrow">React Context API practice</p>
      <h1>Shared counter state</h1>
      <p className="description">
        This app shows how one provider can share state and actions across deeply nested components.
      </p>

      <div className="counter-value">{count}</div>

      <div className="controls">
        <button type="button" onClick={decrement}>
          - {step}
        </button>
        <button type="button" className="primary" onClick={increment}>
          + {step}
        </button>
        <button type="button" onClick={reset}>
          Reset
        </button>
      </div>

      <label className="step-control" htmlFor="step">
        Step size
        <input
          id="step"
          type="range"
          min="1"
          max="10"
          value={step}
          onChange={(event) => setStep(Number(event.target.value))}
        />
        <span>{step}</span>
      </label>

      <div className="nested-panels">
        <Panel title="Consumer one" />
        <Panel title="Consumer two" />
      </div>
    </section>
  )
}

function Panel({ title }) {
  const { count, step } = useCounter()

  return (
    <div className="panel">
      <h2>{title}</h2>
      <p>Reads the same context without prop drilling.</p>
      <strong>
        Count {count} with step {step}
      </strong>
    </div>
  )
}

function ReduxPanel() {
  const dispatch = useDispatch()
  const counterValue = useSelector((state) => state.counter.value)
  const profile = useSelector((state) => state.profile)

  useEffect(() => {
    dispatch(fetchProfile())
  }, [dispatch])

  return (
    <section className="card redux-card">
      <p className="eyebrow">Redux Toolkit practice</p>
      <h1>Store with two slices</h1>
      <p className="description">
        The counter slice manages local Redux state, while the profile slice uses createAsyncThunk to load API data.
      </p>

      <div className="redux-grid">
        <div className="panel">
          <h2>Counter slice</h2>
          <div className="counter-value counter-value--small">{counterValue}</div>
          <div className="controls">
            <button type="button" onClick={() => dispatch(decrement())}>
              -1
            </button>
            <button type="button" className="primary" onClick={() => dispatch(increment())}>
              +1
            </button>
            <button type="button" onClick={() => dispatch(addByAmount(5))}>
              +5
            </button>
            <button type="button" onClick={() => dispatch(reset())}>
              Reset
            </button>
          </div>
        </div>

        <div className="panel">
          <h2>Profile slice</h2>
          <p>Status: {profile.status}</p>
          {profile.error ? <p className="error">{profile.error}</p> : null}
          {profile.data ? (
            <div className="profile-card">
              <strong>{profile.data.name}</strong>
              <p>{profile.data.email}</p>
              <p>{profile.data.company?.name}</p>
            </div>
          ) : (
            <p>Click refresh to load the API data again.</p>
          )}
          <div className="controls">
            <button type="button" className="primary" onClick={() => dispatch(fetchProfile())}>
              Refresh profile
            </button>
            <button type="button" onClick={() => dispatch(clearProfile())}>
              Clear
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function App() {
  return (
    <CounterProvider>
      <main className="app-shell">
        <div className="stack">
          <CounterCard />
          <ReduxPanel />
        </div>
      </main>
    </CounterProvider>
  )
}