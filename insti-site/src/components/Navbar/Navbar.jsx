import React from 'react';
import './Navbar.css';

function Navbar() {
  return (
    <>
      {/* Top Navigation Bar */}
      <nav className="top-nav">
        <div className="container-fluid">
          <div className="nav-content">
             <div className="header-text">
                <h1 className="header-title">INSTI</h1>
                
              </div>
           <p className="header-subtitle">
                  Institut National Supérieur<br />
                  de Technologie Industrielle de<br />
                  Lokossa
                </p>
                <p>_________________________________________________________________________________</p>
            <div className="nav-links">
              <a href="#" className="nav-link">
                <i className="bi bi-person"></i> Accès rapide
              </a>
              <a href="#" className="nav-link">
                <i className="bi bi-eye"></i> Observatoire
              </a>
              <a href="#" className="nav-link">
                <i className="bi bi-person"></i> Accès rapide
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Header */}
      <header className="main-header">
        <div className="container-fluid">
          <div className="header-content">
            <div className="logo-section">
              <div className="logo-circle">
                <img src="/images/logos/insti-logo.png" alt="INSTI Logo" className="logo-img" />
              </div>
             
            </div>
            <nav className="main-nav">
              <a href="#" className="main-nav-link">PRÉSENTATION</a>
              <a href="#" className="main-nav-link">FORMATIONS</a>
              <a href="#" className="main-nav-link">ACTUALITÉS</a>
              <a href="#" className="main-nav-link">VIE ACADÉMIQUE</a>
              <a href="#" className="main-nav-link">RECHERCHES & COOPÉRATIONS</a>
            </nav>
            <div className="header-logo-right">
              <img src="/images/logos/university-logo.png" alt="University Logo" className="right-logo" />
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default Navbar;
