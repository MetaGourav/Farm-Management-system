import { Link } from 'react-router-dom';

function Home() {
  return (
    <section className="home-page">

      {/* ── Hero ── */}
      <div className="hero-card section-card">
        <div className="hero-copy">
          <span className="eyebrow">Modern Farm Management</span>
          <h1>Manage plants, medicines, and methods with confidence.</h1>
          <p className="muted-text">
            A sleek React dashboard for monitoring and managing your farm data.
            Fast, responsive, and designed to feel premium — right from the start.
          </p>
          <div className="hero-actions">
            <Link className="button" to="/plants">🌱 Explore Plants</Link>
            <Link className="button secondary" to="/methods">📋 View Methods</Link>
          </div>
        </div>

        <div className="hero-highlights">
          <div className="highlight-card">
            <h3>🏡 What is ADMT FMS?</h3>
            <p>
              ADMT Farm Management System is a comprehensive platform that helps
              farm owners digitize and streamline every aspect of their agricultural
              operations — from crop tracking to employee payroll.
            </p>
          </div>
          <div className="highlight-card">
            <h3>👥 Three-Role Access</h3>
            <p>
              The system supports <strong>Admin</strong>, <strong>Employee</strong>,
              and <strong>User</strong> logins — each with tailored dashboards and
              permissions to keep data secure and organized.
            </p>
          </div>
          <div className="highlight-card">
            <h3>🌾 What We Manage</h3>
            <p>
              Crops &amp; plants, livestock medicines, farming methods, employee
              records, attendance, and financial reports — all in one place.
            </p>
          </div>
        </div>
      </div>

      {/* ── Feature Cards ── */}
      <div className="features-grid">
        <div className="feature-card">
          <div className="card-icon">🌿</div>
          <h3>Plant Catalog</h3>
          <p>Browse the full list of plants, their soil requirements, and growth conditions.</p>
          <Link className="button secondary" to="/plants" style={{ marginTop: '0.75rem' }}>
            Open Plants →
          </Link>
        </div>

        <div className="feature-card">
          <div className="card-icon">💊</div>
          <h3>Medicine Catalog</h3>
          <p>Track medicine types, dosages, costs, and inventory notes in one place.</p>
          <Link className="button secondary" to="/medicines" style={{ marginTop: '0.75rem' }}>
            Open Medicines →
          </Link>
        </div>

        <div className="feature-card">
          <div className="card-icon">🔬</div>
          <h3>Method Library</h3>
          <p>Keep farming methods organized for consistent and repeatable workflows.</p>
          <Link className="button secondary" to="/methods" style={{ marginTop: '0.75rem' }}>
            Open Methods →
          </Link>
        </div>
      </div>

    </section>
  );
}

export default Home;
