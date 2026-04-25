import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Inscription() {
  const [utilisateur, setUtilisateur] = useState({
    nom: "",
    prenom: "",
    email: "",
    motDePasse: "",
    typeUtilisateur: "CLIENT"
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setUtilisateur({ ...utilisateur, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    axios
      .post("http://localhost:8080/utilisateurs", utilisateur)
      .then(() => {
        setMessage("✅ Inscription réussie !");
        setTimeout(() => navigate("/login"), 1500);
      })
      .catch((err) => {
        setMessage("❌ Erreur lors de l'inscription");
        setLoading(false);
      });
  };

  return (
    <div className="login-container">
      <div className="login-card animate-fade-in">
        <div className="login-logo">🚐</div>
        
        <h1 className="login-title">S'INSCRIRE</h1>
        <p className="login-subtitle">Créez votre compte COTISSE</p>

        {message && (
          <div className={`alert mb-4 ${message.includes('réussie') ? 'alert-success' : 'alert-danger'}`} role="alert">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Nom</label>
            <input
              type="text"
              className="form-control"
              name="nom"
              placeholder="Votre nom"
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Prénom</label>
            <input
              type="text"
              className="form-control"
              name="prenom"
              placeholder="Votre prénom"
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              name="email"
              placeholder="email@exemple.com"
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Mot de passe</label>
            <input
              type="password"
              className="form-control"
              name="motDePasse"
              placeholder="••••••••"
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-4">
            <label className="form-label">Type de compte</label>
            <select
              className="form-select"
              name="typeUtilisateur"
              value={utilisateur.typeUtilisateur}
              onChange={handleChange}
              required
            >
              <option value="CLIENT">Client (Réservation)</option>
              <option value="ADMIN">Administrateur (Gestion)</option>
            </select>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary w-100 py-3"
            disabled={loading}
          >
            {loading ? (
              <span className="spinner-border spinner-border-sm me-2"></span>
            ) : (
              "S'inscrire"
            )}
          </button>
        </form>

        <div className="text-center mt-4">
          <p className="text-white mb-0">
            Déjà un compte ?{" "}
            <Link 
              to="/login" 
              style={{ color: '#10b981', fontWeight: '600' }}
            >
              Se connecter
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Inscription;
