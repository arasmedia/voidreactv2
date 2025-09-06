import React, { useEffect, useMemo, useState } from 'react'
import Home from './pages/Home.jsx'
import Explore from './pages/Explore.jsx'
import Settings from './pages/Settings.jsx'
import TabBar from './components/TabBar.jsx'
import Header from './components/Header.jsx'

const TABS = [
  { key: 'home', label: 'Home', icon: '🏠' },
  { key: 'explore', label: 'Explore', icon: '🧭' },
  { key: 'settings', label: 'Settings', icon: '⚙️' },
]

export default function App() {
  const [tab, setTab] = useState(() => localStorage.getItem('tab') || 'home')
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'auto')

  useEffect(() => {
    localStorage.setItem('tab', tab)
  }, [tab])

  useEffect(() => {
    localStorage.setItem('theme', theme)
    const root = document.documentElement
    if (theme === 'auto') root.removeAttribute('data-theme')
    else root.setAttribute('data-theme', theme)
  }, [theme])

  const title = useMemo(() => TABS.find(t => t.key === tab)?.label || 'App', [tab])

  let content = null
  switch (tab) {
    case 'home':
      content = <Home />
      break
    case 'explore':
      content = <Explore />
      break
    case 'settings':
      content = <Settings theme={theme} setTheme={setTheme} />
      break
    default:
      content = <Home />
  }

  return (
    <div className="app-shell">
      <Header title={title} />
      <main className="content" aria-live="polite">{content}</main>
      <TabBar tabs={TABS} current={tab} onChange={setTab} />
    </div>
  )
}

