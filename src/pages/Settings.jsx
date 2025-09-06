import React from 'react'

export default function Settings({ theme, setTheme }) {
  return (
    <section className="page">
      <div className="card">
        <h2>Settings</h2>
        <div className="field">
          <label htmlFor="theme">Theme</label>
          <select
            id="theme"
            value={theme}
            onChange={e => setTheme(e.target.value)}
          >
            <option value="auto">Auto</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>
        <p className="muted">Your choice persists locally on this device.</p>
      </div>
      <div className="card">
        <h3>About</h3>
        <p>Starter built with React + Vite. Mobile‑first, responsive layout.</p>
      </div>
    </section>
  )
}

