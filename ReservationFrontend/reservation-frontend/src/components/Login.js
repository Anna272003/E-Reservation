import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    axios
      .get("http://localhost:8080/utilisateurs")
      .then((res) => {
        const utilisateur = res.data.find(
          (u) => u.email === email && u.motDePasse === motDePasse
        );

        if (utilisateur) {
          localStorage.setItem("utilisateur", JSON.stringify(utilisateur));
          // Redirection selon le type d'utilisateur
          if (utilisateur.typeUtilisateur === "ADMIN") {
            navigate("/admin-accueil");
          } else {
            navigate("/client-accueil");
          }
        } else {
          setMessage("❌ Email ou mot de passe incorrect");
        }
        setLoading(false);
      })
      .catch((err) => {
        setMessage("Erreur de connexion au serveur");
        setLoading(false);
      });
  };

  return (
    <div className="login-container">
      <div className="login-card animate-fade-in">
        {/* Logo */}
        <div className="login-logo">
          🚐
        </div>
        
        <h1 className="login-title">COTISSE</h1>
        <p className="login-subtitle">Plateforme de gestion de transport</p>

        {message && (
          <div className="alert alert-danger-modern mb-4" role="alert">
            {message}
          </div>
        )}

        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="admin@cotisse.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label">Mot de passe</label>
            <input
              type="password"
              className="form-control"
              placeholder="••••••••"
              value={motDePasse}
              onChange={(e) => setMotDePasse(e.target.value)}
              required
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary w-100 py-3"
            disabled={loading}
          >
            {loading ? (
              <span className="spinner-border spinner-border-sm me-2"></span>
            ) : (
              "Se connecter"
            )}
          </button>
        </form>

        <div className="text-center mt-4">
          <p className="text-white mb-0">
            Pas de compte ?{" "}
            <Link 
              to="/inscription" 
              style={{ color: '#10b981', fontWeight: '600' }}
            >
              S'inscrire
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
