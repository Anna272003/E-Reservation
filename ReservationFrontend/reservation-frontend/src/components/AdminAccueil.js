import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getReservations } from "../services/ReservationService";

function AdminAccueil() {
  const navigate = useNavigate();
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Vérifier si l'utilisateur est connecté
    const utilisateur = localStorage.getItem("utilisateur");
    if (!utilisateur) {
      navigate("/login");
      return;
    }

    const user = JSON.parse(utilisateur);
    // Vérifier si c'est un admin
    if (user.typeUtilisateur !== "ADMIN") {
      navigate("/client-accueil");
      return;
    }

    loadReservations();
  }, [navigate]);

  const loadReservations = () => {
    getReservations()
      .then((res) => {
        setReservations(res.data.slice(0, 5)); // 5 dernières réservations
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erreur chargement réservations:", err);
        setLoading(false);
      });
  };

  const handleLogout = () => {
    localStorage.removeItem("utilisateur");
    window.location.href = "/login";
  };

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh' }}>
      {/* Header Admin */}
      <nav className="navbar navbar-expand-lg modern-navbar">
        <div className="container">
          <Link className="navbar-brand" to="/admin-accueil">
            🚐 <span>E-Reservation</span>
          </Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" style={{borderColor: 'rgba(255,255,255,0.3)'}}>
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <Link className="nav-link active" to="/admin-accueil">🏠 Accueil</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/vehicule">🚗 Véhicules</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/reservations">🎫 Réservations</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/client">👥 Clients</Link>
              </li>
            </ul>
            <button className="btn btn-logout" onClick={handleLogout}>
              🚪 Déconnexion
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section avec image de fond */}
      <div className="hero-section" style={{ 
        backgroundImage: 'url(/voiture.PNG)', 
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        position: 'relative',
        minHeight: '60vh'
      }}>
        {/* Overlay sombre */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(15, 23, 42, 0.8)',
          backdropFilter: 'blur(2px)'
        }}></div>
        
        <div className="container" style={{ position: 'relative', zIndex: 2, paddingTop: '4rem', paddingBottom: '4rem' }}>
          <div className="text-center" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="display-1 mb-4" style={{ color: 'white' }}>📊</div>
            <h1 className="display-4 fw-bold mb-4" style={{ color: 'white', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
              Espace Administrateur
            </h1>
            <p className="lead mb-4" style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.25rem' }}>
              Gérez votre plateforme de transport en toute simplicité
            </p>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '3rem', marginTop: '-50px', position: 'relative', zIndex: 3 }}>
        {/* Section Actions Principales */}
        <div className="row mb-5">
          <div className="col-lg-8 mb-4">
            <div className="card h-100 shadow-sm" style={{ border: 'none', borderRadius: '16px', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
              <div className="card-body p-5">
                <div className="row align-items-center">
                  <div className="col-md-8">
                    <h2 className="mb-3">🚀 Gérez votre activité</h2>
                    <p className="lead mb-4" style={{ opacity: 0.9 }}>
                      Accédez à tous les outils nécessaires pour piloter votre flotte et suivre vos réservations en temps réel.
                    </p>
                    <div className="d-flex flex-wrap gap-2">
                      <Link to="/vehicule" className="btn btn-light btn-lg me-2 mb-2">
                        🚗 Gérer les véhicules
                      </Link>
                      <Link to="/reservations" className="btn btn-light btn-lg me-2 mb-2">
                        🎫 Voir les réservations
                      </Link>
                      <Link to="/client" className="btn btn-light btn-lg mb-2">
                        👥 Gérer les clients
                      </Link>
                    </div>
                  </div>
                  <div className="col-md-4 text-center">
                    <div className="display-1 mb-3">📈</div>
                    <p className="mb-0" style={{ opacity: 0.8 }}>Vue d'ensemble complète</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-4 mb-4">
            <div className="card h-100 shadow-sm" style={{ border: 'none', borderRadius: '16px', background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white' }}>
              <div className="card-body text-center py-4">
                <div className="display-4 mb-3">⚡</div>
                <h3 className="mb-3">Actions rapides</h3>
                <p className="mb-4" style={{ opacity: 0.9 }}>
                  Effectuez vos tâches courantes en un clic
                </p>
                <div className="d-grid gap-2">
                  <Link to="/vehicule" className="btn btn-light">
                    + Nouveau véhicule
                  </Link>
                  <Link to="/reservations" className="btn btn-light">
                    📋 Voir toutes les réservations
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Réservations récentes */}
        <div className="card shadow-sm mb-5" style={{ border: 'none', borderRadius: '16px' }}>
          <div className="card-body p-4">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <div>
                <h3 className="card-title mb-0" style={{ color: '#1e293b' }}>📅 Dernières réservations</h3>
                <p className="text-muted mb-0" style={{ fontSize: '0.9rem' }}>Suivez l'activité récente de votre plateforme</p>
              </div>
              <Link to="/reservations" className="btn btn-outline-primary">
                Voir l'historique complet →
              </Link>
            </div>
            
            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Chargement...</span>
                </div>
              </div>
            ) : reservations.length > 0 ? (
              <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead>
                    <tr>
                      <th>Client</th>
                      <th>Véhicule</th>
                      <th>Trajet</th>
                      <th>Places</th>
                      <th>Date</th>
                      <th>Statut</th>
                    </tr>
                  </thead>
                  <tbody>
                    {reservations.map((reservation) => {
                      const firstPlace = reservation.places && reservation.places[0];
                      const vehicule = firstPlace?.vehicule;
                      return (
                        <tr key={reservation.id_reservation}>
                          <td>
                            <div>
                              <strong className="d-block">{reservation.client?.prenom} {reservation.client?.nom}</strong>
                              <small className="text-muted">{reservation.client?.email}</small>
                            </div>
                          </td>
                          <td>
                            {vehicule ? (
                              <div>
                                <strong className="d-block">{vehicule.type}</strong>
                                <small className="text-muted">{vehicule.immatriculation}</small>
                              </div>
                            ) : (
                              <span className="text-muted">-</span>
                            )}
                          </td>
                          <td>
                            <span className="text-nowrap">
                              {vehicule?.ville_depart} → {vehicule?.ville_arrivee}
                            </span>
                          </td>
                          <td>
                            <span className="badge bg-primary">
                              {reservation.places?.length || 0}
                            </span>
                          </td>
                          <td>
                            <div className="text-nowrap">
                              {new Date(reservation.date_reservation).toLocaleDateString('fr-FR')}
                            </div>
                          </td>
                          <td>
                            <span className={`badge ${reservation.statut === 'confirmée' ? 'bg-success' : 'bg-warning'}`}>
                              {reservation.statut}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-5">
                <div className="display-6 text-muted mb-3">📭</div>
                <p className="text-muted">Aucune réservation pour le moment</p>
                <p className="text-muted mb-0" style={{ fontSize: '0.9rem' }}>Les nouvelles réservations apparaîtront ici</p>
              </div>
            )}
          </div>
        </div>

        {/* Pied de page */}
        <div className="text-center py-4" style={{ borderTop: '1px solid #e2e8f0' }}>
          <p className="text-muted mb-0">
            Plateforme E-Reservation - Gestion de transport
          </p>
        </div>
      </div>
    </div>
  );
}

export default AdminAccueil;