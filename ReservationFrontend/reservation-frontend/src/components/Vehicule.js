import React, { useEffect, useState } from "react";
import {
  getVehicules,
  addVehicule,
  updateVehicule,
} from "../services/VehiculeService";
import { getPrix } from "../services/PrixService";

const VILLES = [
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

function Vehicule() {
  const initialState = {
    immatriculation: "",
    couleur: "",
    type: "",
    capacite: "",
    ville_depart: "",
    ville_arrivee: "",
    nom_chauffeur: "",
    telephone_chauffeur: "",
    id_prix: "",
  };

  const [vehicules, setVehicules] = useState([]);
  const [prixList, setPrixList] = useState([]);
  const [form, setForm] = useState(initialState);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    loadVehicules();
    loadPrix();
  }, []);

  const loadVehicules = async () => {
    try {
      const res = await getVehicules();
      if (Array.isArray(res.data)) {
        setVehicules(res.data);
      } else {
        setVehicules([]);
      }
    } catch (err) {
      console.error("Erreur:", err);
      setVehicules([]);
    }
  };

  const loadPrix = async () => {
    try {
      const res = await getPrix();
      if (Array.isArray(res.data)) {
        setPrixList(res.data);
      }
    } catch (err) {
      console.error("Erreur prix:", err);
    }
  };

  const getPrixLibelle = (prix) => {
    if (!prix) return "-";
    return prix.montant ? `${prix.montant} Ar` : "-";
  };

  // Validation
  const validateForm = () => {
    const newErrors = {};
    
    // Immatriculation
    if (!form.immatriculation.trim()) {
      newErrors.immatriculation = "L'immatriculation est requise";
    }
    
    // Couleur
    if (!form.couleur.trim()) {
      newErrors.couleur = "La couleur est requise";
    }
    
    // Type
    if (!form.type) {
      newErrors.type = "Le type est requis";
    }
    
    // Capacité
    if (!form.capacite || parseInt(form.capacite) < 1) {
      newErrors.capacite = "La capacité doit être au moins 1";
    } else if (parseInt(form.capacite) > 100) {
      newErrors.capacite = "La capacité ne peut pas dépasser 100";
    }
    
    // Ville départ
    if (!form.ville_depart) {
      newErrors.ville_depart = "La ville de départ est requise";
    }
    
    // Ville arrivée
    if (!form.ville_arrivee) {
      newErrors.ville_arrivee = "La ville d'arrivée est requise";
    }
    
    // Chauffeur - letters only
    if (form.nom_chauffeur && !/^[a-zA-Z\s\-éèêëàâäùûüôöîïç]+$/.test(form.nom_chauffeur)) {
      newErrors.nom_chauffeur = "Le nom ne doit contenir que des lettres";
    }
    
    // Téléphone chauffeur - exactly 10 digits
    if (form.telephone_chauffeur && !/^\d{10}$/.test(form.telephone_chauffeur)) {
      newErrors.telephone_chauffeur = "Le téléphone doit avoir exactement 10 chiffres";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    // Clear error when typing
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    
    if (!validateForm()) return;
    
    try {
      const payload = {
        ...form,
        capacite: form.capacite ? parseInt(form.capacite) : 0,
        id_prix: form.id_prix ? parseInt(form.id_prix) : null,
      };

      if (editingId) {
        await updateVehicule(editingId, payload);
      } else {
        await addVehicule(payload);
      }
      setForm(initialState);
      setEditingId(null);
      setErrors({});
      loadVehicules();
    } catch (err) {
      console.error("Erreur:", err);
      setError("Impossible d'enregistrer.");
    }
  };

  const handleEdit = (v) => {
    setForm({
      immatriculation: v.immatriculation,
      couleur: v.couleur,
      type: v.type,
      capacite: v.capacite,
      ville_depart: v.ville_depart || "",
      ville_arrivee: v.ville_arrivee || "",
      nom_chauffeur: v.nom_chauffeur || "",
      telephone_chauffeur: v.telephone_chauffeur || "",
      id_prix: v.prix?.id_prix || "",
    });
    setEditingId(v.id_vehicule);
    setErrors({});
  };

  const resetForm = () => {
    setForm(initialState);
    setEditingId(null);
    setErrors({});
  };

  return (
    <div style={{background: '#f8fafc', minHeight: '100vh'}}>
      {/* PAGE HEADER */}
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">🚗 Gestion des Véhicules</h1>
          <p className="page-subtitle">Gérez votre flotte de véhicules</p>
        </div>
      </div>

      <div className="container pb-5" style={{marginTop: '-30px'}}>
        {error && <div className="alert alert-danger-modern mb-4">{error}</div>}

        {/* FORMULAIRE */}
        <div className="modern-card mb-4">
          <div className="card-header">
            <i className="fas fa-plus-circle me-2"></i>
            {editingId ? "✏️ Modifier un Véhicule" : "➕ Ajouter un Nouveau Véhicule"}
          </div>
          <div className="card-body form-modern">
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-3">
                  <label className="form-label">Immatriculation *</label>
                  <input
                    className={`form-control ${errors.immatriculation ? 'is-invalid' : ''}`}
                    name="immatriculation"
                    placeholder="Ex: 1234T"
                    value={form.immatriculation}
                    onChange={handleChange}
                  />
                  {errors.immatriculation && <div className="invalid-feedback">{errors.immatriculation}</div>}
                </div>

                <div className="col-md-3">
                  <label className="form-label">Couleur *</label>
                  <input
                    className={`form-control ${errors.couleur ? 'is-invalid' : ''}`}
                    name="couleur"
                    placeholder="Ex: Rouge"
                    value={form.couleur}
                    onChange={handleChange}
                  />
                  {errors.couleur && <div className="invalid-feedback">{errors.couleur}</div>}
                </div>

                <div className="col-md-2">
                  <label className="form-label">Type *</label>
                  <select
                    className={`form-select ${errors.type ? 'is-invalid' : ''}`}
                    name="type"
                    value={form.type}
                    onChange={handleChange}
                  >
                    <option value="">Sélectionner</option>
                    <option value="VIP">VIP</option>
                    <option value="CLASSIC">CLASSIC</option>
                    <option value="Standard">Standard</option>
                  </select>
                  {errors.type && <div className="invalid-feedback">{errors.type}</div>}
                </div>

                <div className="col-md-2">
                  <label className="form-label">Capacité *</label>
                  <input
                    type="number"
                    className={`form-control ${errors.capacite ? 'is-invalid' : ''}`}
                    name="capacite"
                    placeholder="Nb places"
                    value={form.capacite}
                    onChange={handleChange}
                    min={1}
                    max={100}
                  />
                  {errors.capacite && <div className="invalid-feedback">{errors.capacite}</div>}
                </div>

                <div className="col-md-3">
                  <label className="form-label">Ville départ *</label>
                  <select
                    className={`form-select ${errors.ville_depart ? 'is-invalid' : ''}`}
                    name="ville_depart"
                    value={form.ville_depart}
                    onChange={handleChange}
                  >
                    <option value="">Sélectionner</option>
                    {VILLES.map((ville) => (
                      <option key={ville} value={ville}>{ville}</option>
                    ))}
                  </select>
                  {errors.ville_depart && <div className="invalid-feedback">{errors.ville_depart}</div>}
                </div>

                <div className="col-md-3">
                  <label className="form-label">Ville arrivée *</label>
                  <select
                    className={`form-select ${errors.ville_arrivee ? 'is-invalid' : ''}`}
                    name="ville_arrivee"
                    value={form.ville_arrivee}
                    onChange={handleChange}
                  >
                    <option value="">Sélectionner</option>
                    {VILLES.map((ville) => (
                      <option key={ville} value={ville}>{ville}</option>
                    ))}
                  </select>
                  {errors.ville_arrivee && <div className="invalid-feedback">{errors.ville_arrivee}</div>}
                </div>

                <div className="col-md-3">
                  <label className="form-label">Nom Chauffeur</label>
                  <input
                    className={`form-control ${errors.nom_chauffeur ? 'is-invalid' : ''}`}
                    name="nom_chauffeur"
                    placeholder="Nom du chauffeur"
                    value={form.nom_chauffeur}
                    onChange={handleChange}
                  />
                  {errors.nom_chauffeur && <div className="invalid-feedback">{errors.nom_chauffeur}</div>}
                </div>

                <div className="col-md-3">
                  <label className="form-label">Téléphone</label>
                  <input
                    className={`form-control ${errors.telephone_chauffeur ? 'is-invalid' : ''}`}
                    name="telephone_chauffeur"
                    placeholder="0341234567"
                    value={form.telephone_chauffeur}
                    onChange={handleChange}
                    maxLength={10}
                  />
                  {errors.telephone_chauffeur && <div className="invalid-feedback">{errors.telephone_chauffeur}</div>}
                </div>

                <div className="col-md-3">
                  <label className="form-label">Prix</label>
                  <select
                    className="form-select"
                    name="id_prix"
                    value={form.id_prix}
                    onChange={handleChange}
                  >
                    <option value="">Sélectionner un prix</option>
                    {prixList.map((p) => (
                      <option key={p.id_prix} value={p.id_prix}>{p.montant} Ar</option>
                    ))}
                  </select>
                </div>

                <div className="col-md-2 d-flex align-items-end">
                  <button className="btn btn-success w-100">
                    {editingId ? "Modifier" : "Ajouter"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* TABLEAU */}
        <div className="modern-card">
          <div className="card-header">
            <i className="fas fa-car me-2"></i>Liste des Véhicules ({vehicules.length})
          </div>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table-modern table mb-0">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Immat</th>
                    <th>Couleur</th>
                    <th>Type</th>
                    <th>Cap</th>
                    <th>Départ</th>
                    <th>Arrivée</th>
                    <th>Chauffeur</th>
                    <th>Téléphone</th>
                    <th>Prix</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {vehicules.length > 0 ? (
                    vehicules.map((v) => (
                      <tr key={v.id_vehicule}>
                        <td><span className="badge bg-secondary">{v.id_vehicule}</span></td>
                        <td className="fw-bold">{v.immatriculation}</td>
                        <td>{v.couleur}</td>
                        <td><span className="badge badge-info-modern">{v.type}</span></td>
                        <td>{v.capacite}</td>
                        <td>{v.ville_depart}</td>
                        <td>{v.ville_arrivee}</td>
                        <td>{v.nom_chauffeur}</td>
                        <td>{v.telephone_chauffeur}</td>
                        <td className="text-success fw-bold">{getPrixLibelle(v.prix)}</td>
                        <td className="text-end">
                          <button
                            className="btn btn-warning btn-sm"
                            onClick={() => handleEdit(v)}
                          >
                            ✏️ Modifier
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="11" className="text-center py-4">
                        <div className="fs-1 mb-2">🚗</div>
                        <p className="text-muted">Aucun véhicule trouvé</p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Vehicule;
