import React, { useState } from 'react';
import './styles/Navbar.css';

const Navbar = ({ user, onOpenAuth, onLogout }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <a href="#Hero" className="logo" onClick={handleNavClick}>
        IronFit<span>Elite</span>
      </a>

      <button
        type="button"
        className="nav-toggle"
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen((prev) => !prev)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav className={`nav-drawer ${menuOpen ? 'open' : ''}`}>
        <ul className="nav-links">
          <li>
            <a href="#Hero" onClick={handleNavClick}>Home</a>
          </li>
          <li>
            <a href="#BodyBuilding" onClick={handleNavClick}>Build Body</a>
          </li>
          <li>
            <a href="#Advisor" onClick={handleNavClick}>Coach Steps</a>
          </li>
          <li>
            <a href="#Programs" onClick={handleNavClick}>Programs</a>
          </li>
          <li>
            <a href="#Trainers" onClick={handleNavClick}>Trainers</a>
          </li>
          <li>
            <a href="#Contact" onClick={handleNavClick}>Contact</a>
          </li>
        </ul>

        <div className="nav-actions">
          {user ? (
            <div className="user-pill">
              <span className="user-avatar" aria-hidden="true">
                {user.name.charAt(0).toUpperCase()}
              </span>
              <span className="user-name">{user.name}</span>
              <button type="button" className="logout-btn" onClick={onLogout}>
                Logout
              </button>
            </div>
          ) : (
            <>
              <button
                type="button"
                className="login-btn"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenAuth('login');
                }}
              >
                Login
              </button>
              <button
                type="button"
                className="join-btn"
                onClick={() => {
                  setMenuOpen(false);
                  onOpenAuth('register');
                }}
              >
                Register
              </button>
            </>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
