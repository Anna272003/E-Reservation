import React from "react";
import { useNavigate, Link } from "react-router-dom";

function Accueil() {
  const navigate = useNavigate();

  return (
    <div className="hero-section">
      
      {/* HERO CONTENT */}
      <div className="hero-content d-flex justify-content-center align-items-center text-center" style={{height: '80vh'}}>
        <div className="container">
          <div style={{
            background: 'rgba(15, 23, 42, 0.8)',
            backdropFilter: 'blur(10px)',
            padding: '3rem',
            borderRadius: '20px',
            border: '1px solid rgba(255,255,255,0.1)',
            maxWidth: '700px',
            margin: '0 auto'
          }}>
            <div className="display-1 mb-4">🚌</div>
            <h1 className="hero-title mb-3">Bienvenue sur COTISSE</h1>
            <p className="hero-subtitle mb-4">
              Réservez vos voyages facilement et rapidement.<br/>
              Une plateforme moderne de gestion de transport à Madagascar.
            </p>

            <div className="hero-buttons d-flex gap-3 justify-content-center flex-wrap">
              <button
                className="btn btn-success btn-lg px-4 py-3 fw-bold"
                onClick={() => navigate("/inscription")}
                style={{borderRadius: '12px'}}
              >
                🚀 S'inscrire
              </button>

              <button 
                className="btn btn-outline-light btn-lg px-4 py-3 fw-bold"
                onClick={() => navigate("/login")}
                style={{borderRadius: '12px'}}
              >
                Se connecter
              </button>
            </div>

            {/* Features */}
            <div className="row mt-5 pt-4 border-top border-secondary">
              <div className="col-md-4">
                <div className="fs-1 mb-2">🚗</div>
                <div className="text-white fw-bold">Multi-Véhicules</div>
                <small className="text-secondary">Bus, taxi, vans</small>
              </div>
              <div className="col-md-4">
                <div className="fs-1 mb-2">📱</div>
                <div className="text-white fw-bold">Réservation Facile</div>
                <small className="text-secondary">En quelques clics</small>
              </div>
              <div className="col-md-4">
                <div className="fs-1 mb-2">💰</div>
                <div className="text-white fw-bold">Prix Abordables</div>
                <small className="text-secondary">Tarifs transparents</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Accueil;
