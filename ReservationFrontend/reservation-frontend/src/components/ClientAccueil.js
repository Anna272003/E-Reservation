import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getVehicules } from "../services/VehiculeService";

const VILLES_PAR_DEFAUT = [
  "Antananarivo",
  "Fianarantsoa",
  "Toamasina",
  "Antsirabe",
  "Mahajanga",
  "Toliara",
  "Sambava",
  "Taolagnaro",
  "Morondava",
  "Hell-Ville",
];

function ClientAccueil() {
  const navigate = useNavigate();
  const [allVehicules, setAllVehicules] = useState([]);
  const [villesDepart, setVillesDepart] = useState([]);
  const [villesArrivee, setVillesArrivee] = useState([]);
  const [search, setSearch] = useState({
    ville_depart: "",
    ville_arrivee: ""
  });
  const [vehicules, setVehicules] = useState([]);

  useEffect(() => {
    // Vérifier si l'utilisateur est connecté
    const utilisateur = localStorage.getItem("utilisateur");
    if (!utilisateur) {
      navigate("/login");
      return;
    }

    const user = JSON.parse(utilisateur);
    // Vérifier si c'est un client
    if (user.typeUtilisateur !== "CLIENT") {
      navigate("/dashboard");
      return;
    }

    loadVehicules();
  }, [navigate]);

  const loadVehicules = () => {
    getVehicules()
      .then((res) => {
        const vehiculesData = res.data;
        setAllVehicules(vehiculesData);
        
        const villesDep = [...new Set(vehiculesData.map(v => v.ville_depart).filter(Boolean))];
        const villesArr = [...new Set(vehiculesData.map(v => v.ville_arrivee).filter(Boolean))];
        
        setVillesDepart(villesDep.length > 0 ? villesDep : VILLES_PAR_DEFAUT);
        setVillesArrivee(villesArr.length > 0 ? villesArr : VILLES_PAR_DEFAUT);
      })
      .catch((err) => {
        console.error("Erreur:", err);
        setVillesDepart(VILLES_PAR_DEFAUT);
        setVillesArrivee(VILLES_PAR_DEFAUT);
      });
  };

  const handleSearch = (e) => {
    e.preventDefault();

    const filtered = allVehicules.filter(v => 
      v.ville_depart && v.ville_arrivee &&
      v.ville_depart.toLowerCase().includes(search.ville_depart.toLowerCase()) &&
      v.ville_arrivee.toLowerCase().includes(search.ville_arrivee.toLowerCase())
    );
    setVehicules(filtered);
  };

  return (
    <div style={{ background: '#f8fafc', minHeight: '100vh' }}>
     

      {/* Hero Section avec image de fond */}
      <div className="hero-section" style={{ 
        backgroundImage: 'url(/voiture.PNG)', 
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        position: 'relative',
        minHeight: '80vh'
      }}>
        {/* Overlay sombre */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(15, 23, 42, 0.7)',
          backdropFilter: 'blur(2px)'
        }}></div>
        
        <div className="container" style={{ position: 'relative', zIndex: 2, paddingTop: '4rem', paddingBottom: '4rem' }}>
          <div className="text-center" style={{ maxWidth: '800px', margin: '0 auto' }}>
            <div className="display-1 mb-4" style={{ color: 'white' }}>🚌</div>
            <h1 className="display-4 fw-bold mb-4" style={{ color: 'white', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
              Bienvenue sur E-Reservation !
            </h1>
            <p className="lead mb-4" style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.25rem' }}>
              Réservez vos trajets en toute simplicité et sécurité
            </p>
            <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem' }}>
              Votre plateforme de transport de confiance à Madagascar
            </p>
          </div>
        </div>
      </div>

      <div className="container" style={{ paddingTop: '2rem', paddingBottom: '3rem' }}>
        {/* Section Recherche Rapide */}
        <div className="card shadow-sm mb-5" style={{ border: 'none', borderRadius: '16px', marginTop: '-50px', position: 'relative', zIndex: 3 }}>
          <div className="card-body p-4">
            <h3 className="card-title text-center mb-4" style={{ color: '#1e293b' }}>🔍 Rechercher un trajet</h3>
            <form onSubmit={handleSearch}>
              <div className="row g-3 align-items-end">
                <div className="col-md-5">
                  <label className="form-label">Ville de départ</label>
                  <select
                    className="form-select"
                    value={search.ville_depart}
                    onChange={(e) => setSearch({ ...search, ville_depart: e.target.value })}
                  >
                    <option value="">Sélectionnez...</option>
                    {villesDepart.map((ville, i) => (
                      <option key={i} value={ville}>{ville}</option>
                    ))}
                  </select>
                </div>
                <div className="col-md-5">
                  <label className="form-label">Ville d'arrivée</label>
                  <select
                    className="form-select"
                    value={search.ville_arrivee}
                    onChange={(e) => setSearch({ ...search, ville_arrivee: e.target.value })}
                  >
                    <option value="">Sélectionnez...</option>
                    {villesArrivee.map((ville, i) => (
                      <option key={i} value={ville}>{ville}</option>
                    ))}
                  </select>
                </div>
                <div className="col-md-2">
                  <button type="submit" className="btn btn-primary w-100 py-2">
                    Rechercher
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Résultats de recherche */}
        {vehicules.length > 0 && (
          <div className="mb-5">
            <h3 className="mb-4" style={{ color: '#1e293b' }}>Résultats trouvés</h3>
            <div className="row">
              {vehicules.map((vehicule) => (
                <div key={vehicule.id_vehicule} className="col-md-6 mb-4">
                  <div className="card h-100 shadow-sm" style={{ border: 'none', borderRadius: '12px' }}>
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <div>
                          <h5 className="card-title mb-1">{vehicule.type}</h5>
                          <p className="card-text text-muted mb-0">{vehicule.immatriculation}</p>
                        </div>
                        <span className="badge" style={{ background: '#10b981', color: 'white' }}>
                          {vehicule.capacite} places
                        </span>
                      </div>
                      
                      <div className="mb-3">
                        <p className="mb-1"><strong>Départ :</strong> {vehicule.ville_depart}</p>
                        <p className="mb-1"><strong>Arrivée :</strong> {vehicule.ville_arrivee}</p>
                        <p className="mb-1"><strong>Date :</strong> {new Date(vehicule.date_depart).toLocaleDateString('fr-FR')}</p>
                      </div>

                      <div className="d-flex justify-content-between align-items-center">
                        <span className="h4 mb-0" style={{ color: '#10b981' }}>
                          {vehicule.prix?.toLocaleString()} Ar
                        </span>
                        <Link to="/recherche" className="btn btn-primary">
                          Réserver
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ClientAccueil;