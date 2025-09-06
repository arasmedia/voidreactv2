import React from 'react'

export default function Header({ title }) {
  return (
    <header className="topbar">
      <h1 className="title">{title}</h1>
    </header>
  )
}

