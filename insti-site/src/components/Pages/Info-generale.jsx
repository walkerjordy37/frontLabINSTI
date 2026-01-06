import React from 'react';
import './Info-generale.css';
const Labo = () => {
  return (
    <div className="labo-container">
      {/* Header / Navigation */}
      <header className="labo-header px-4 py-3">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="brand-title">Labo GC - Génie Civil</h2>
          <button className="btn-prototype">Partager le prototype</button>
        </div>

        <nav className="nav-pills-container">
          <button className="nav-pill active">Info. générale</button>
          <button className="nav-pill">Equipements</button>
          <button className="nav-pill">TPs</button>
          <button className="nav-pill">Galerie</button>
        </nav>
      </header>

      <main className="container-fluid px-5 mt-5">
        <div className="row g-5">
          {/* Section Gauche : Contenu */}
          <div className="col-lg-8">
            <h1 className="content-title">Laboratoire de Génie Civil – INSTI</h1>
            <p className="content-description">
              Le laboratoire de génie civil de l'INSTI est un espace dédié aux essais sur les 
              matériaux de construction, aux études géotechniques et au contrôle qualité, 
              afin de garantir la fiabilité des ouvrages et soutenir la recherche en 
              infrastructures durables.
            </p>

            <div className="row mt-4 g-4">
              <div className="col-md-6">
                <div className="image-wrapper">
                  <img src="https://via.placeholder.com/600x400" alt="Labo" className="img-fluid" />
                </div>
              </div>
              <div className="col-md-6">
                <div className="image-wrapper">
                  <img src="https://via.placeholder.com/600x400" alt="Chantier" className="img-fluid" />
                </div>
              </div>
            </div>
          </div>

          {/* Section Droite : Carte du Chef de Département */}
          <div className="col-lg-4">
            <aside className="profile-card">
              <div className="profile-header text-center">
                <h4 className="role-title">Chef Département</h4>
                <div className="avatar-container">
                  <img 
                    src="https://via.placeholder.com/150" 
                    alt="Chef de département" 
                    className="avatar-img"
                  />
                </div>
                <h3 className="profile-name">M. KOUDONGNON Pa...</h3>
                <p className="profile-subtitle">Titre</p>
                <div className="dots">...</div>
              </div>

              <div className="contact-info">
                <div className="contact-item">
                  <span className="icon">📞</span>
                  <span>+229 01XXXXXXXX</span>
                </div>
                <div className="contact-item">
                  <span className="icon">✉️</span>
                  <a href="mailto:patriko75@gmail.com">patriko75@gmail.com</a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Labo;
