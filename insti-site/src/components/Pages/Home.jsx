import React from 'react';
import './Home.css';


function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <h2 className="hero-title">Nos Laboratoires Pédagogiques</h2>
          <p className="hero-subtitle">Découvrez nos plateformes de recherche de pointe</p>
        </div>
      </section>

      {/* Laboratory Cards */}
      <section className="labs-section">
        <div className="container">
          <div className="row g-4 justify-content-center">
            {/* Labo GC */}
            <div className="col-lg-3 col-md-6">
              <div className="lab-card">
                <div className="lab-image" style={{backgroundImage: 'url(/images/labs/labo-gc.jpg)'}}>
                  <div className="lab-worker-icon"></div>
                </div>
               <div className="lab-info">
  <a href="/Labo" style={{ textDecoration: 'none', color: 'inherit' }}>
    <h3 className="lab-title">Labo GC</h3>
  </a>
  <p className="lab-description">Génie Civil</p>
</div>
              </div>
            </div>

            {/* Labo GE */}
            <div className="col-lg-3 col-md-6">
              <div className="lab-card">
                <div className="lab-image lab-image-ge">
                  <div className="wind-turbines"></div>
                </div>
                <div className="lab-info">
                  <h3 className="lab-title">Labo GE</h3>
                  <p className="lab-description">Génie Énergétique</p>
                </div>
              </div>
            </div>

            {/* Labo GEI */}
            <div className="col-lg-3 col-md-6">
              <div className="lab-card">
                <div className="lab-image lab-image-gei">
                  <div className="circuit-board"></div>
                </div>
                <div className="lab-info">
                  <h3 className="lab-title">Labo GEI</h3>
                  <p className="lab-description">Génie Électrique et Informatique</p>
                </div>
              </div>
            </div>

            {/* Labo GMP */}
            <div className="col-lg-3 col-md-6">
              <div className="lab-card">
                <div className="lab-image lab-image-gmp">
                  <div className="mechanical-equipment"></div>
                </div>
                <div className="lab-info">
                  <h3 className="lab-title">Labo GMP</h3>
                  <p className="lab-description">Génie Mécanique et Productique</p>
                  
                </div>
              </div>
            </div>

            {/* Additional GEI */}
            <div className="col-lg-3 col-md-6">
              <div className="lab-card">
                <div className="lab-image lab-image-gei-2">
                  <div className="construction-site"></div>
                </div>
                <div className="lab-info">
                  <h3 className="lab-title">Labo GEI</h3>
                  <p className="lab-description">Génie Électrique et Informatique</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
