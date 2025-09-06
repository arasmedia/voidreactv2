import React from 'react'

export default function TabBar({ tabs, current, onChange }) {
  return (
    <nav className="tabbar" role="tablist" aria-label="Primary">
      {tabs.map(t => (
        <button
          key={t.key}
          role="tab"
          aria-selected={current === t.key}
          className={current === t.key ? 'tab active' : 'tab'}
          onClick={() => onChange(t.key)}
        >
          <span className="icon" aria-hidden>{t.icon}</span>
          <span className="label">{t.label}</span>
        </button>
      ))}
      <div className="safe-area-spacer" />
    </nav>
  )
}

