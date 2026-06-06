function About() {
  const features = [
    { icon: '⚛️', label: 'React Router-driven navigation' },
    { icon: '🧩', label: 'Component-based modular UI' },
    { icon: '🎨', label: 'Premium dark-theme styling system' },
    { icon: '🔌', label: 'Ready for future PHP API integration' },
    { icon: '📱', label: 'Fully responsive across all devices' },
  ];

  return (
    <section className="section-card" style={{ maxWidth: 720, margin: '0 auto' }}>
      <h2>About Farm Management</h2>
      <p style={{ marginBottom: '1.5rem' }}>
        This React front-end is a modern replacement for the existing user-facing pages.
        It centralizes navigation, renders high-quality forms, and neatly separates UI
        from backend PHP logic — making the system faster, prettier, and easier to maintain.
      </p>

      <div style={{ display: 'grid', gap: '0.7rem' }}>
        {features.map((f) => (
          <div
            key={f.label}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.85rem',
              padding: '0.85rem 1rem',
              background: 'rgba(46,204,113,0.07)',
              border: '1px solid rgba(46,204,113,0.18)',
              borderRadius: '12px',
              fontSize: '0.88rem',
              color: 'rgba(232,240,254,0.80)',
            }}
          >
            <span style={{ fontSize: '1.2rem' }}>{f.icon}</span>
            {f.label}
          </div>
        ))}
      </div>
    </section>
  );
}

export default About;
