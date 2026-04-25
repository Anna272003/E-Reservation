import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDashboardStats } from "../services/DashboardService";

function Dashboard() {
  const [stats, setStats] = useState({
    nombreClients: 0,
    nombreVehicules: 0,
    nombreReservations: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = () => {
    getDashboardStats()
      .then((res) => {
        setStats({
          nombreClients: res.data.nombreClients,
          nombreVehicules: res.data.nombreVehicules,
          nombreReservations: res.data.nombreReservations,
        });
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erreur chargement stats:", err);
        setLoading(false);
      });
  };

  if (loading) {
    return (
      <div className="container mt-5 text-center">
        <div className="spinner-border text-success" role="status">
          <span className="visually-hidden">Chargement...</span>
        </div>
      </div>
    );
  }

  return (
    <div style={{background: '#f8fafc', minHeight: '100vh'}}>
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">📊 Dashboard Administrateur</h1>
          <p className="page-subtitle">Gérez votre système de transport</p>
        </div>
      </div>

      <div className="container" style={{marginTop: '-30px'}}>
        {/* STATS CARDS - Only 3 now */}
        <div className="row mb-4">
          <div className="col-md-4">
            <div className="stat-card clients">
              <div className="stat-icon">👥</div>
              <div className="stat-number">{stats.nombreClients}</div>
              <div className="stat-label">Clients</div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="stat-card vehicles">
              <div className="stat-icon">🚗</div>
              <div className="stat-number">{stats.nombreVehicules}</div>
              <div className="stat-label">Véhicules</div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="stat-card reservations">
              <div className="stat-icon">🎫</div>
              <div className="stat-number">{stats.nombreReservations}</div>
              <div className="stat-label">Réservations</div>
            </div>
          </div>
        </div>

        {/* ADMIN MENU */}
        <div className="modern-card mb-4">
          <div className="card-header">
            <i className="fas fa-cogs me-2"></i>⚙️ Gestion du Système
          </div>
          <div className="card-body">
            <div className="row g-4">
              <div className="col-md-3">
                <Link to="/client" className="text-decoration-none">
                  <div className="text-center p-4 rounded-3 border border-2 border-success hover-effect">
                    <div className="fs-1 mb-2">👥</div>
                    <div className="fw-bold text-success">Gestion Clients</div>
                  </div>
                </Link>
              </div>
              <div className="col-md-3">
                <Link to="/vehicule" className="text-decoration-none">
                  <div className="text-center p-4 rounded-3 border border-2 border-success hover-effect">
                    <div className="fs-1 mb-2">🚗</div>
                    <div className="fw-bold text-success">Gestion Véhicules</div>
                  </div>
                </Link>
              </div>
              <div className="col-md-3">
                <Link to="/reservations" className="text-decoration-none">
                  <div className="text-center p-4 rounded-3 border border-2 border-success hover-effect">
                    <div className="fs-1 mb-2">🎫</div>
                    <div className="fw-bold text-success">Réservations</div>
                  </div>
                </Link>
              </div>
              <div className="col-md-3">
                <Link to="/place" className="text-decoration-none">
                  <div className="text-center p-4 rounded-3 border border-2 border-success hover-effect">
                    <div className="fs-1 mb-2">🪑</div>
                    <div className="fw-bold text-success">Gestion Places</div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* NEW RESERVATION CARD */}
        <div className="modern-card">
          <div className="card-header">
            <i className="fas fa-plus-circle me-2"></i>🔍 Réservation Client
          </div>
          <div className="card-body text-center py-5">
            <p className="text-muted mb-4">Créer une nouvelle réservation pour un client</p>
            <Link to="/recherche" className="btn btn-primary-modern btn-lg px-5 py-3">
              ➕ Nouvelle Réservation
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        .hover-effect:hover {
          background: #d1fae5 !important;
          transform: translateY(-5px);
        }
      `}</style>
    </div>
  );
}

export default Dashboard;