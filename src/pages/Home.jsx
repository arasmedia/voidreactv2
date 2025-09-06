import React from 'react'

export default function Home() {
  return (
    <section className="page">
      <div className="card">
        <h2>Welcome 👋</h2>
        <p>
          This is a mobile‑first React starter. Resize the window or open on a
          phone to see the layout.
        </p>
      </div>
      <div className="grid">
        {[1, 2, 3, 4].map(i => (
          <article key={i} className="card">
            <h3>Card {i}</h3>
            <p>Responsive grid card content goes here.</p>
            <button className="btn">Action</button>
          </article>
        ))}
      </div>
    </section>
  )
}

