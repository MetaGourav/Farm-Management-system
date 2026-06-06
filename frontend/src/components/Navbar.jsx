import { NavLink } from 'react-router-dom';
import './Navbar.css';

const activeStyle = {
  color: '#2ecc71',
  background: 'rgba(46,204,113,0.12)',
  borderColor: 'rgba(46,204,113,0.30)',
};

function Navbar() {
  return (
    <header className="navbar-shell">
      <div className="navbar-brand">
        <span className="navbar-brand-icon">🌿</span>
        <span className="navbar-brand-text">
          ADMT <span>Farm</span> Management
        </span>
      </div>
      <nav className="navbar-links">
        <NavLink to="/" end style={({ isActive }) => (isActive ? activeStyle : undefined)}>
          Home
        </NavLink>
        <NavLink to="/plants" style={({ isActive }) => (isActive ? activeStyle : undefined)}>
          Plants
        </NavLink>
        <NavLink to="/medicines" style={({ isActive }) => (isActive ? activeStyle : undefined)}>
          Medicines
        </NavLink>
        <NavLink to="/methods" style={({ isActive }) => (isActive ? activeStyle : undefined)}>
          Methods
        </NavLink>
        <NavLink to="/about" style={({ isActive }) => (isActive ? activeStyle : undefined)}>
          About
        </NavLink>
        <NavLink to="/contact" style={({ isActive }) => (isActive ? activeStyle : undefined)}>
          Contact
        </NavLink>
      </nav>
    </header>
  );
}

export default Navbar;
