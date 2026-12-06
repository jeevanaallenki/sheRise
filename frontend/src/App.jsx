import { useEffect, useState } from 'react'
import {
  checkBackendHealth,
  checkDatabaseHealth,
} from './services/healthService'

const STATUS = {
  loading: 'loading',
  connected: 'connected',
  disconnected: 'disconnected',
}

function statusLabel(status) {
  if (status === STATUS.loading) return 'Checking...'
  if (status === STATUS.connected) return 'Connected'
  return 'Disconnected'
}

function App() {
  const [backendStatus, setBackendStatus] = useState(STATUS.loading)
  const [databaseStatus, setDatabaseStatus] = useState(STATUS.loading)

  useEffect(() => {
    let cancelled = false

    async function loadHealth() {
      const backend = await checkBackendHealth()
      if (!cancelled) {
        setBackendStatus(backend.ok ? STATUS.connected : STATUS.disconnected)
      }

      if (!backend.ok) {
        if (!cancelled) {
          setDatabaseStatus(STATUS.disconnected)
        }
        return
      }

      const database = await checkDatabaseHealth()
      if (!cancelled) {
        setDatabaseStatus(
          database.ok ? STATUS.connected : STATUS.disconnected,
        )
      }
    }

    loadHealth()

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <main className="app">
      <h1>SheRise</h1>
      <p className="tagline">Empowering Women, Enabling Futures</p>

      <section className="status-panel" aria-live="polite">
        <h2>Project Initialization Status</h2>
        <ul className="status-list">
          <li>
            <span>Frontend</span>
            <strong className="status connected">Connected</strong>
          </li>
          <li>
            <span>Backend</span>
            <strong className={`status ${backendStatus}`}>
              {statusLabel(backendStatus)}
            </strong>
          </li>
          <li>
            <span>PostgreSQL</span>
            <strong className={`status ${databaseStatus}`}>
              {statusLabel(databaseStatus)}
            </strong>
          </li>
        </ul>
      </section>
    </main>
  )
}

export default App
