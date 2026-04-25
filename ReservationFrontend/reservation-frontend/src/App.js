import { Routes, Route, Link, useLocation, Navigate } from "react-router-dom";

import Login from "./components/Login";
import Inscription from "./components/Inscription";
import Accueil from "./components/Accueil";
import Vehicule from "./components/Vehicule";
import Client from "./components/Client";
import Prix from "./components/Prix";
import Place from "./components/Place";
import Dashboard from "./components/Dashboard";
import Recherche from "./components/Recherche";
import ReservationAdmin from "./components/ReservationAdmin";
import ClientAccueil from "./components/ClientAccueil";
import AdminAccueil from "./components/AdminAccueil";

function App() {
  const location = useLocation();
  const utilisateur = localStorage.getItem("utilisateur");
  const isLoggedIn = !!utilisateur;
  const isAuthPage = location.pathname === "/login" || location.pathname === "/inscription" || location.pathname === "/";
  
  // Récupérer le type d'utilisateur
  let userType = null;
  if (isLoggedIn) {
    try {
      const user = JSON.parse(utilisateur);
      userType = user.typeUtilisateur;
    } catch (e) {
      console.error("Erreur de parsing utilisateur:", e);
    }
  }
  
  const handleLogout = () => {
    localStorage.removeItem("utilisateur");
    window.location.href = "/login";
  };

  // Composant pour protéger les routes admin
  const AdminRoute = ({ children }) => {
    if (!isLoggedIn || userType !== "ADMIN") {
      return <Navigate to="/login" replace />;
    }
    return children;
  };

  // Composant pour protéger les routes client
  const ClientRoute = ({ children }) => {
    if (!isLoggedIn || userType !== "CLIENT") {
      return <Navigate to="/login" replace />;
    }
    return children;
  };

  return (
    <>
      {/* MODERN NAVBAR - show only when logged in AND not on auth pages */}
      {isLoggedIn && !isAuthPage && (
        <nav className="navbar navbar-expand-lg modern-navbar">
          <div className="container">
            <Link className="navbar-brand" to={userType === "ADMIN" ? "/admin-accueil" : "/client-accueil"}>
              🚐 <span>E-Reservation</span>
            </Link>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" style={{borderColor: 'rgba(255,255,255,0.3)'}}>
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav me-auto">
                {userType === "ADMIN" ? (
                  <>
                    <li className="nav-item">
                      <Link className="nav-link" to="/admin-accueil">🏠 Accueil</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/dashboard">📊 Dashboard</Link>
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
                  </>
                ) : (
                  <>
                    <li className="nav-item">
                      <Link className="nav-link active" to="/client-accueil">🏠 Accueil</Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/recherche">🔍 Réserver</Link>
                    </li>
                  </>
                )}
              </ul>
              <button className="btn btn-logout" onClick={handleLogout}>
                🚪 Déconnexion
              </button>
            </div>
          </div>
        </nav>
      )}

      {/* ROUTES */}
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/inscription" element={<Inscription />} />
        <Route path="/accueil" element={<Accueil />} />
        
        {/* Routes Admin */}
        <Route path="/admin-accueil" element={
          <AdminRoute>
            <AdminAccueil />
          </AdminRoute>
        } />
        <Route path="/dashboard" element={
          <AdminRoute>
            <Dashboard />
          </AdminRoute>
        } />
        <Route path="/vehicule" element={
          <AdminRoute>
            <Vehicule />
          </AdminRoute>
        } />
        <Route path="/reservations" element={
          <AdminRoute>
            <ReservationAdmin />
          </AdminRoute>
        } />
        <Route path="/client" element={
          <AdminRoute>
            <Client />
          </AdminRoute>
        } />
        <Route path="/prix" element={
          <AdminRoute>
            <Prix />
          </AdminRoute>
        } />
        <Route path="/place" element={
          <AdminRoute>
            <Place />
          </AdminRoute>
        } />
        
        {/* Routes Client */}
        <Route path="/client-accueil" element={
          <ClientRoute>
            <ClientAccueil />
          </ClientRoute>
        } />
        <Route path="/recherche" element={
          <ClientRoute>
            <Recherche />
          </ClientRoute>
        } />
      </Routes>
    </>
  );
}

export default App;
