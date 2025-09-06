import React from 'react'

export default function Explore() {
  return (
    <section className="page">
      <div className="card">
        <h2>Explore</h2>
        <p>Search, discover content, or integrate your features here.</p>
        <form className="search">
          <input type="search" placeholder="Search..." aria-label="Search" />
          <button className="btn" type="button">Go</button>
        </form>
      </div>
      <ul className="list">
        {Array.from({ length: 12 }).map((_, i) => (
          <li key={i} className="list-item">Item {i + 1}</li>
        ))}
      </ul>
    </section>
  )
}

