import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { generateReservationPDF } from "../services/PdfService";
import { getVehicules } from "../services/VehiculeService";
import { creerReservation } from "../services/ReservationService";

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

function Recherche() {
  const navigate = useNavigate();
  const [allVehicules, setAllVehicules] = useState([]);
  const [villesDepart, setVillesDepart] = useState([]);
  const [villesArrivee, setVillesArrivee] = useState([]);
  
  const [search, setSearch] = useState({
    ville_depart: "",
    ville_arrivee: ""
  });
  const [vehicules, setVehicules] = useState([]);
  const [selectedVehicule, setSelectedVehicule] = useState(null);
  const [places, setPlaces] = useState([]);
  const [selectedPlaces, setSelectedPlaces] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [recapitulatif, setRecapitulatif] = useState(null);
  const [errors, setErrors] = useState({});

  const [client, setClient] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: ""
  });

  // Vérifier si l'utilisateur est un client
  useEffect(() => {
    const utilisateur = localStorage.getItem("utilisateur");
    if (!utilisateur) {
      navigate("/login");
      return;
    }
    
    const user = JSON.parse(utilisateur);
    // Rediriger les admins vers leur page d'accueil
    if (user.typeUtilisateur === "ADMIN") {
      navigate("/admin-accueil");
      return;
    }
    
    // Pré-remplir les informations du client
    setClient({
      nom: user.nom || "",
      prenom: user.prenom || "",
      email: user.email || "",
      telephone: ""
    });
    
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
    setError("");
    setSuccess("");
    setSelectedVehicule(null);
    setRecapitulatif(null);
    setSelectedPlaces([]);

    const filtered = allVehicules.filter(v => 
      v.ville_depart && v.ville_arrivee &&
      v.ville_depart.toLowerCase().includes(search.ville_depart.toLowerCase()) &&
      v.ville_arrivee.toLowerCase().includes(search.ville_arrivee.toLowerCase())
    );
    setVehicules(filtered);
  };

  const handleSelectVehicule = (vehicule) => {
    setSelectedVehicule(vehicule);
    setSelectedPlaces([]);
    
    if (vehicule.places && vehicule.places.length > 0) {
      const availablePlaces = vehicule.places.filter(p => 
        p.statut !== "reserver" && p.statut !== "réservé"
      );
      setPlaces(availablePlaces);
    } else {
      const virtualPlaces = [];
      for (let i = 1; i <= vehicule.capacite; i++) {
        virtualPlaces.push({ id_place: i, numero: i, statut: "libre" });
      }
      setPlaces(virtualPlaces);
    }
  };

  // Toggle place selection (multiple)
  const togglePlaceSelection = (place) => {
    const isSelected = selectedPlaces.some(p => 
      (p.id_place || p.id) === (place.id_place || place.id)
    );
    
    if (isSelected) {
      setSelectedPlaces(selectedPlaces.filter(p => 
        (p.id_place || p.id) !== (place.id_place || place.id)
      ));
    } else {
      setSelectedPlaces([...selectedPlaces, place]);
    }
  };

  // Client validation
  const validateClient = () => {
    const newErrors = {};
    
    if (!client.nom.trim()) {
      newErrors.nom = "Le nom est requis";
    } else if (!/^[a-zA-Z\s\-éèêëàâäùûüôöîïç]+$/.test(client.nom)) {
      newErrors.nom = "Le nom ne doit contenir que des lettres";
    }
    
    if (!client.prenom.trim()) {
      newErrors.prenom = "Le prénom est requis";
    } else if (!/^[a-zA-Z\s\-éèêëàâäùûüôöîïç]+$/.test(client.prenom)) {
      newErrors.prenom = "Le prénom ne doit contenir que des lettres";
    }
    
    if (!client.email.trim()) {
      newErrors.email = "L'email est requis";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(client.email)) {
      newErrors.email = "Email invalide";
    }
    
    if (!client.telephone.trim()) {
      newErrors.telephone = "Le téléphone est requis";
    } else if (!/^\d{10}$/.test(client.telephone)) {
      newErrors.telephone = "Le téléphone doit avoir exactement 10 chiffres";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleClientChange = (e) => {
    setClient({ ...client, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handleReservation = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (selectedPlaces.length === 0) {
      setError("Veuillez sélectionner au moins une place");
      return;
    }

    if (!validateClient()) return;

    try {
      // Créer une seule réservation avec toutes les places sélectionnées
      const payload = {
        nom: client.nom,
        prenom: client.prenom,
        email: client.email,
        telephone: client.telephone,
        idPlaces: selectedPlaces.map(p => p.id_place || p.id)
      };
      
      const reservation = await creerReservation(payload);

      // Générer la facture PDF automatiquement
      const fakeReservation = {
        id_reservation: reservation.data.id_reservation,
        date_reservation: new Date().toISOString(),
        client: {
          nom: client.nom,
          prenom: client.prenom,
          email: client.email,
          telephone: client.telephone,
        },
        places: selectedPlaces.map(p => ({
          numero: p.numero,
          vehicule: {
            type: selectedVehicule.type,
            immatriculation: selectedVehicule.immatriculation,
            ville_depart: selectedVehicule.ville_depart,
            ville_arrivee: selectedVehicule.ville_arrivee,
            nom_chauffeur: selectedVehicule.nom_chauffeur,
            telephone_chauffeur: selectedVehicule.telephone_chauffeur,
            prix: { montant: selectedVehicule.prix?.montant || 0 },
          }
        })),
      };
      generateReservationPDF(fakeReservation);

      // Afficher une notification de succès
      const notification = document.createElement('div');
      notification.className = 'notification-custom';
      notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 12px;">
          <span style="font-size: 24px;">✅</span>
          <div>
            <strong style="font-size: 16px;">Réservation confirmée !</strong>
            <p style="margin: 0; font-size: 14px;">Votre facture a été générée et téléchargée</p>
          </div>
        </div>
      `;
      document.body.appendChild(notification);
      
      // Supprimer la notification après 5 secondes
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 5000);

      // Créer le récépissé
      setRecapitulatif({
        client: `${client.nom} ${client.prenom}`,
        email: client.email,
        telephone: client.telephone,
        vehicule: selectedVehicule.type,
        immatriculation: selectedVehicule.immatriculation,
        chauffeur: selectedVehicule.nom_chauffeur,
        telephoneChauffeur: selectedVehicule.telephone_chauffeur,
        places: selectedPlaces.map(p => p.numero).join(", "),
        nombrePlaces: selectedPlaces.length,
        trajet: `${selectedVehicule.ville_depart} → ${selectedVehicule.ville_arrivee}`,
        prix: (selectedVehicule.prix?.montant || 0) * selectedPlaces.length,
        prixUnitaire: selectedVehicule.prix?.montant || 0,
        dateReservation: new Date().toLocaleDateString("fr-FR"),
        numeroReservation: reservation.data.id_reservation || Date.now()
      });
      setSuccess("✅ Réservation confirmée! Votre facture a été générée.");
    } catch (err) {
      console.error("Erreur réservation:", err);
      setError(err.response?.data?.error || "❌ Erreur lors de la réservation");
    }
  };

  const handleBack = () => {
    setSelectedVehicule(null);
    setSelectedPlaces([]);
    setSuccess("");
    setError("");
    setRecapitulatif(null);
    setErrors({});
  };

  const handleFermerRecu = () => {
    navigate("/dashboard");
  };

  const handleGeneratePDF = () => {
    // Create a fake reservation object for PDF
    const fakeReservation = {
      id_reservation: recapitulatif.numeroReservation,
      date_reservation: new Date().toISOString(),
      client: {
        nom: client.nom,
        prenom: client.prenom,
        email: client.email,
        telephone: client.telephone,
      },
      places: selectedPlaces.map(p => ({
        numero: p.numero,
        vehicule: {
          type: selectedVehicule.type,
          immatriculation: selectedVehicule.immatriculation,
          ville_depart: selectedVehicule.ville_depart,
          ville_arrivee: selectedVehicule.ville_arrivee,
          nom_chauffeur: selectedVehicule.nom_chauffeur,
          telephone_chauffeur: selectedVehicule.telephone_chauffeur,
          prix: { montant: selectedVehicule.prix?.montant || 0 },
        }
      })),
    };
    generateReservationPDF(fakeReservation);
  };

  return (
    <div style={{background: '#f8fafc', minHeight: '100vh'}}>
      {/* PAGE HEADER */}
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">🔍 Rechercher un Trajet</h1>
          <p className="page-subtitle">Trouvez votre véhicule idéal pour votre voyage</p>
        </div>
      </div>

      <div className="container pb-5" style={{marginTop: '-30px'}}>
        {/* RECHERCHE DE TRAJET */}
        <div className="modern-card mb-4">
          <div className="card-header">
            <i className="fas fa-map-marker-alt me-2"></i>📍 Entrez votre trajet
          </div>
          <div className="card-body">
            <form onSubmit={handleSearch}>
              <div className="row g-3">
                <div className="col-md-4">
                  <label className="form-label">Ville de départ</label>
                  <select
                    className="form-select"
                    value={search.ville_depart}
                    onChange={(e) => setSearch({ ...search, ville_depart: e.target.value })}
                    required
                  >
                    <option value="">Sélectionner</option>
                    {villesDepart.map((ville) => (
                      <option key={ville} value={ville}>{ville}</option>
                    ))}
                  </select>
                </div>
                <div className="col-md-4">
                  <label className="form-label">Ville d'arrivée</label>
                  <select
                    className="form-select"
                    value={search.ville_arrivee}
                    onChange={(e) => setSearch({ ...search, ville_arrivee: e.target.value })}
                    required
                  >
                    <option value="">Sélectionner</option>
                    {villesArrivee.map((ville) => (
                      <option key={ville} value={ville}>{ville}</option>
                    ))}
                  </select>
                </div>
                <div className="col-md-4 d-flex align-items-end">
                  <button type="submit" className="btn btn-success w-100 fw-bold">
                    🔍 Rechercher
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        {error && (
          <div className="alert alert-danger-modern alert-dismissible fade show" role="alert">
            {error}
            <button type="button" className="btn-close" onClick={() => setError("")}></button>
          </div>
        )}
        
        {success && (
          <div className="alert alert-success-modern alert-dismissible fade show" role="alert">
            {success}
            <button type="button" className="btn-close" onClick={() => setSuccess("")}></button>
          </div>
        )}

        {/* RÉSULTATS DE RECHERCHE */}
        {vehicules.length > 0 && !selectedVehicule && (
          <div className="modern-card mb-4">
            <div className="card-header">
              <i className="fas fa-car me-2"></i>🚗 Véhicules Disponibles
            </div>
            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table-modern table mb-0">
                  <thead>
                    <tr>
                      <th>Type</th>
                      <th>Capacité</th>
                      <th>Départ</th>
                      <th>Arrivée</th>
                      <th>Chauffeur</th>
                      <th>Téléphone</th>
                      <th>Prix</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {vehicules.map((v) => (
                      <tr key={v.id_vehicule}>
                        <td><span className="badge badge-success-modern">{v.type}</span></td>
                        <td>{v.capacite} places</td>
                        <td>{v.ville_depart}</td>
                        <td>{v.ville_arrivee}</td>
                        <td>{v.nom_chauffeur}</td>
                        <td>{v.telephone_chauffeur}</td>
                        <td className="text-success fw-bold">{v.prix?.montant ? `${v.prix.montant} Ar` : "-"}</td>
                        <td>
                          <button
                            className="btn btn-outline-success btn-sm"
                            onClick={() => handleSelectVehicule(v)}
                          >
                            🪑 Sélectionner
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* SÉLECTION DE PLACE ET RÉSERVATION */}
        {selectedVehicule && !recapitulatif && (
          <div className="modern-card mb-4">
            <div className="card-header d-flex justify-content-between align-items-center">
              <div><i className="fas fa-chair me-2"></i>🪑 Sélectionner les Places</div>
              <button className="btn btn-light btn-sm" onClick={handleBack}>
                ← Retour
              </button>
            </div>
            <div className="card-body">
              <div className="alert alert-success mb-4">
                <div className="row">
                  <div className="col-md-6">
                    <strong>Véhicule:</strong> {selectedVehicule.type} | 
                    <strong> Immat:</strong> {selectedVehicule.immatriculation}
                  </div>
                  <div className="col-md-6">
                    <strong>Trajet:</strong> {selectedVehicule.ville_depart} ➝ {selectedVehicule.ville_arrivee} |
                    <strong> Prix:</strong> <span className="text-success fw-bold">{selectedVehicule.prix?.montant || "-"} Ar/place</span>
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <h6 className="text-success mb-3">
                  Choisissez vos places (plusieurs possibles):
                  {selectedPlaces.length > 0 && (
                    <span className="badge bg-success ms-2">{selectedPlaces.length} selected</span>
                  )}
                </h6>
                {places.length > 0 ? (
                  <div className="d-flex flex-wrap gap-2">
                    {places.map((place) => {
                      const isSelected = selectedPlaces.some(p => p.id_place === place.id_place);
                      return (
                        <button
                          key={place.id_place}
                          className={`place-btn ${isSelected ? 'selected' : ''}`}
                          onClick={() => togglePlaceSelection(place)}
                        >
                          <span className="fs-5">💺</span>
                          <span>Place {place.numero}</span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="alert alert-warning">
                    <p className="mb-0">⚠️ Aucune place disponible pour ce véhicule.</p>
                  </div>
                )}
              </div>

              {places.length > 0 && (
                <div className="border-top pt-4">
                  <h6 className="text-success mb-3">👤 Vos informations:</h6>
                  <form onSubmit={handleReservation}>
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label">Nom *</label>
                        <input
                          type="text"
                          name="nom"
                          className={`form-control ${errors.nom ? 'is-invalid' : ''}`}
                          placeholder="Nom (lettres uniquement)"
                          value={client.nom}
                          onChange={handleClientChange}
                        />
                        {errors.nom && <div className="invalid-feedback">{errors.nom}</div>}
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Prénom *</label>
                        <input
                          type="text"
                          name="prenom"
                          className={`form-control ${errors.prenom ? 'is-invalid' : ''}`}
                          placeholder="Prénom (lettres uniquement)"
                          value={client.prenom}
                          onChange={handleClientChange}
                        />
                        {errors.prenom && <div className="invalid-feedback">{errors.prenom}</div>}
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Email *</label>
                        <input
                          type="email"
                          name="email"
                          className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                          placeholder="email@exemple.com"
                          value={client.email}
                          onChange={handleClientChange}
                        />
                        {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                      </div>
                      <div className="col-md-6">
                        <label className="form-label">Téléphone *</label>
                        <input
                          type="tel"
                          name="telephone"
                          className={`form-control ${errors.telephone ? 'is-invalid' : ''}`}
                          placeholder="0341234567 (10 chiffres)"
                          value={client.telephone}
                          onChange={handleClientChange}
                          maxLength={10}
                        />
                        {errors.telephone && <div className="invalid-feedback">{errors.telephone}</div>}
                      </div>
                    </div>

                    <div className="mt-4">
                      <button 
                        type="submit" 
                        className="btn btn-success btn-lg fw-bold"
                        disabled={selectedPlaces.length === 0}
                      >
                        ✅ Confirmer {selectedPlaces.length > 0 ? `${selectedPlaces.length} Réservation(s)` : "ma Réservation"}
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        )}

        {/* RÉCÉPISSÉ DE RÉSERVATION */}
        {recapitulatif && (
          <div className="modern-card mb-4">
            <div className="card-header bg-success text-white text-center">
              <h4 className="mb-0">🎫 RÉCÉPISSÉ DE RÉSERVATION</h4>
            </div>
            <div className="card-body">
              <div className="text-center mb-4">
                <span className="display-1">✅</span>
                <h4 className="text-success mt-2">Réservation Confirmée!</h4>
                <p className="text-muted">Numéro: #{recapitulatif.numeroReservation}</p>
              </div>

              <div className="row justify-content-center">
                <div className="col-md-8">
                  <div className="card bg-light">
                    <div className="card-body">
                      <h5 className="text-success border-bottom pb-2 mb-3">📋 Détails de la Réservation</h5>
                      
                      <div className="row mb-2">
                        <div className="col-md-6"><strong>Client:</strong></div>
                        <div className="col-md-6">{recapitulatif.client}</div>
                      </div>
                      
                      <div className="row mb-2">
                        <div className="col-md-6"><strong>Email:</strong></div>
                        <div className="col-md-6">{recapitulatif.email}</div>
                      </div>
                      
                      <div className="row mb-2">
                        <div className="col-md-6"><strong>Téléphone:</strong></div>
                        <div className="col-md-6">{recapitulatif.telephone}</div>
                      </div>

                      <hr className="my-3" />

                      <div className="row mb-2">
                        <div className="col-md-6"><strong>Véhicule:</strong></div>
                        <div className="col-md-6">{recapitulatif.vehicule} ({recapitulatif.immatriculation})</div>
                      </div>

                      <div className="row mb-2">
                        <div className="col-md-6"><strong>Trajet:</strong></div>
                        <div className="col-md-6">{recapitulatif.trajet}</div>
                      </div>

                      <div className="row mb-2">
                        <div className="col-md-6"><strong>Places:</strong></div>
                        <div className="col-md-6">Place #{recapitulatif.places}</div>
                      </div>

                      <div className="row mb-2">
                        <div className="col-md-6"><strong>Prix unitaire:</strong></div>
                        <div className="col-md-6">{recapitulatif.prixUnitaire.toLocaleString()} Ar</div>
                      </div>

                      <div className="row mb-2">
                        <div className="col-md-6"><strong>Nombre de places:</strong></div>
                        <div className="col-md-6">{recapitulatif.nombrePlaces}</div>
                      </div>

                      <hr className="my-3" />

                      <div className="row mb-2">
                        <div className="col-md-6"><strong>Chauffeur:</strong></div>
                        <div className="col-md-6">{recapitulatif.chauffeur}</div>
                      </div>

                      <div className="row mb-2">
                        <div className="col-md-6"><strong>Téléphone Chauffeur:</strong></div>
                        <div className="col-md-6">{recapitulatif.telephoneChauffeur}</div>
                      </div>

                      <div className="row mt-3 p-3 bg-success text-white rounded">
                        <div className="col-md-6">
                          <strong className="fs-5">Montant total à payer:</strong>
                        </div>
                        <div className="col-md-6">
                          <strong className="fs-4">{recapitulatif.prix.toLocaleString()} Ar</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-center mt-4">
                <div className="d-flex justify-content-center gap-3">
                  <button 
                    className="btn btn-warning btn-lg fw-bold"
                    onClick={handleGeneratePDF}
                  >
                    <i className="bi bi-file-pdf me-2"></i>
                    Générer votre reçu 📄
                  </button>
                  <button 
                    className="btn btn-success btn-lg fw-bold"
                    onClick={handleFermerRecu}
                  >
                    Retour au Dashboard
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {vehicules.length === 0 && search.ville_depart && search.ville_arrivee && !selectedVehicule && (
          <div className="alert alert-warning text-center">
            <h5>🔍 Aucun résultat</h5>
            <p className="mb-0">Aucun véhicule disponible pour ce trajet.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Recherche;