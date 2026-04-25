import React, { useEffect, useState } from "react";
import {
  getPrix,
  addPrix,
  updatePrix,
  deletePrix,
} from "../services/PrixService";

function Prix() {
  const [prixList, setPrixList] = useState([]);
  const [montant, setMontant] = useState("");
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    loadPrix();
  }, []);

  const loadPrix = () => {
    getPrix().then((res) => setPrixList(res.data));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const data = { montant: parseFloat(montant) };

    if (editingId) {
      updatePrix(editingId, data).then(() => {
        resetForm();
        loadPrix();
      });
    } else {
      addPrix(data).then(() => {
        resetForm();
        loadPrix();
      });
    }
  };

  const handleEdit = (p) => {
    setMontant(p.montant);
    setEditingId(p.id_prix);
  };

  const handleDelete = (id) => {
    if (window.confirm("Supprimer ce prix ?")) {
      deletePrix(id).then(() => loadPrix());
    }
  };

  const resetForm = () => {
    setMontant("");
    setEditingId(null);
  };

  return (
    <div style={{background: '#f8fafc', minHeight: '100vh'}}>
      {/* PAGE HEADER */}
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">💰 Gestion des Prix</h1>
          <p className="page-subtitle">Définissez vos tarifs</p>
        </div>
      </div>

      <div className="container pb-5" style={{marginTop: '-30px'}}>
        {/* FORMULAIRE */}
        <div className="modern-card mb-4">
          <div className="card-header">
            <i className="fas fa-plus-circle me-2"></i>
            {editingId ? "✏️ Modifier un Prix" : "➕ Ajouter un Prix"}
          </div>
          <div className="card-body form-modern">
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label">Montant (Ariary)</label>
                  <input
                    type="number"
                    step="100"
                    className="form-control"
                    placeholder="Ex: 50000"
                    value={montant}
                    onChange={(e) => setMontant(e.target.value)}
                    required
                  />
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
            <i className="fas fa-dollar-sign me-2"></i>Liste des Prix ({prixList.length})
          </div>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table-modern table mb-0">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Montant</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {prixList.map((p) => (
                    <tr key={p.id_prix}>
                      <td><span className="badge bg-secondary">{p.id_prix}</span></td>
                      <td>
                        <span className="badge bg-success fs-6">
                          {p.montant.toLocaleString()} Ar
                        </span>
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
                          onClick={() => handleDelete(p.id_prix)}
                        >
                          🗑️
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {prixList.length === 0 && (
              <div className="text-center py-5 text-muted">
                <div className="fs-1 mb-2">💰</div>
                <p>Aucun prix trouvé</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Prix;
