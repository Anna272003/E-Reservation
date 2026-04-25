import React, { useEffect, useState } from "react";
import {
  getPlaces,
  addPlace,
  updatePlace,
  deletePlace,
} from "../services/PlaceService";

import { getVehicules } from "../services/VehiculeService";

function Place() {
  const [places, setPlaces] = useState([]);
  const [vehicules, setVehicules] = useState([]);

  const [form, setForm] = useState({
    numero: "",
    statut: "libre",
    vehiculeId: "",
  });

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    getPlaces().then((res) => setPlaces(res.data));
    getVehicules().then((res) => setVehicules(res.data));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = {
      numero: parseInt(form.numero),
      statut: form.statut,
      vehicule: form.vehiculeId
        ? { id_vehicule: parseInt(form.vehiculeId) }
        : null,
    };

    if (editingId) {
      updatePlace(editingId, data).then(() => {
        resetForm();
        loadData();
      });
    } else {
      addPlace(data).then(() => {
        resetForm();
        loadData();
      });
    }
  };

  const handleEdit = (p) => {
    setForm({
      numero: p.numero,
      statut: p.statut,
      vehiculeId: p.vehicule?.id_vehicule || "",
    });
    setEditingId(p.id_place);
  };

  const handleDelete = (id) => {
    if (window.confirm("Supprimer cette place ?")) {
      deletePlace(id).then(() => loadData());
    }
  };

  const resetForm = () => {
    setForm({
      numero: "",
      statut: "libre",
      vehiculeId: "",
    });
    setEditingId(null);
  };

  return (
    <div style={{background: '#f8fafc', minHeight: '100vh'}}>
      {/* PAGE HEADER */}
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">🪑 Gestion des Places</h1>
          <p className="page-subtitle">Gérez les places dans les véhicules</p>
        </div>
      </div>

      <div className="container pb-5" style={{marginTop: '-30px'}}>
        {/* FORMULAIRE */}
        <div className="modern-card mb-4">
          <div className="card-header">
            <i className="fas fa-plus-circle me-2"></i>
            {editingId ? "✏️ Modifier une Place" : "➕ Ajouter une Place"}
          </div>
          <div className="card-body form-modern">
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-3">
                  <label className="form-label">Numéro</label>
                  <input
                    type="number"
                    name="numero"
                    className="form-control"
                    placeholder="Numéro de place"
                    value={form.numero}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-3">
                  <label className="form-label">Statut</label>
                  <select
                    name="statut"
                    className="form-select"
                    value={form.statut}
                    onChange={handleChange}
                  >
                    <option value="libre">Libre</option>
                    <option value="reserver">Réservé</option>
                  </select>
                </div>

                <div className="col-md-4">
                  <label className="form-label">Véhicule</label>
                  <select
                    name="vehiculeId"
                    className="form-select"
                    value={form.vehiculeId}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Sélectionner un véhicule</option>
                    {vehicules.map((v) => (
                      <option key={v.id_vehicule} value={v.id_vehicule}>
                        {v.immatriculation} - {v.type} ({v.ville_depart} → {v.ville_arrivee})
                      </option>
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
            <i className="fas fa-chair me-2"></i>Liste des Places ({places.length})
          </div>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table-modern table mb-0">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Numéro</th>
                    <th>Statut</th>
                    <th>Véhicule</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {places.map((p) => (
                    <tr key={p.id_place}>
                      <td><span className="badge bg-secondary">{p.id_place}</span></td>
                      <td>
                        <span className="badge badge-info-modern">#{p.numero}</span>
                      </td>
                      <td>
                        <span
                          className={`badge ${p.statut === "libre" ? "badge-success-modern" : "badge-warning-modern"}`}
                        >
                          {p.statut === "libre" ? "Libre" : "Réservé"}
                        </span>
                      </td>
                      <td>
                        {p.vehicule
                          ? `${p.vehicule.immatriculation} (${p.vehicule.type})`
                          : "Aucun"}
                      </td>
                      <td className="text-end">
                        <button
                          className="btn btn-warning btn-sm me-2"
                          onClick={() => handleEdit(p)}
                        >
                          ✏️
                        </button>

                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => handleDelete(p.id_place)}
                        >
                          🗑️
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {places.length === 0 && (
              <div className="text-center py-5 text-muted">
                <div className="fs-1 mb-2">🪑</div>
                <p>Aucune place trouvée</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Place;
