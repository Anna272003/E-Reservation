import React, { useEffect, useState } from "react";
import {
  getClients,
  addClient,
  updateClient,
} from "../services/ClientService";

function Client() {
  const [clients, setClients] = useState([]);

  const [form, setForm] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    loadClients();
  }, []);

  const loadClients = () => {
    getClients().then((res) => setClients(res.data));
  };

  // Validation - only letters and common name characters
  const isValidName = (value) => {
    return /^[a-zA-Z\s\-éèêëàâäùûüôöîïç.'-]+$/.test(value);
  };

  // Validation - 10 digits
  const isValidPhone = (value) => {
    return /^\d{10}$/.test(value);
  };

  // Validation
  const validateForm = () => {
    const newErrors = {};
    
    if (!form.nom.trim()) {
      newErrors.nom = "Le nom est requis";
    } else if (!isValidName(form.nom)) {
      newErrors.nom = "Le nom ne doit contenir que des lettres";
    }
    
    if (!form.prenom.trim()) {
      newErrors.prenom = "Le prénom est requis";
    } else if (!isValidName(form.prenom)) {
      newErrors.prenom = "Le prénom ne doit contenir que des lettres";
    }
    
    if (!form.email.trim()) {
      newErrors.email = "L'email est requis";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Email invalide";
    }
    
    if (!form.telephone.trim()) {
      newErrors.telephone = "Le téléphone est requis";
    } else if (!isValidPhone(form.telephone)) {
      newErrors.telephone = "Le téléphone doit avoir exactement 10 chiffres";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    // For nom/prenom - only allow letters and common name characters
    if (e.target.name === 'nom' || e.target.name === 'prenom') {
      const value = e.target.value.replace(/[^a-zA-Z\s\-éèêëàâäùûüôöîïç.'-]/g, '');
      setForm({ ...form, [e.target.name]: value });
    } else if (e.target.name === 'telephone') {
      // Only digits for phone
      const value = e.target.value.replace(/\D/g, '').slice(0, 10);
      setForm({ ...form, [e.target.name]: value });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
    }
    
    // Clear error when typing
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    if (editingId) {
      updateClient(editingId, form)
        .then(() => {
          alert("✓ Client modifié avec succès!");
          setEditingId(null);
          resetForm();
          loadClients();
        })
        .catch((err) => {
          console.error("Erreur modification:", err);
          alert("Erreur lors de la modification du client");
        });
    } else {
      addClient(form)
        .then(() => {
          resetForm();
          loadClients();
        })
        .catch((err) => {
          console.error("Erreur ajout:", err);
          alert("Erreur lors de l'ajout du client");
        });
    }
  };

  const handleEdit = (client) => {
    setForm(client);
    setEditingId(client.id_client);
    setErrors({});
  };

  const resetForm = () => {
    setForm({
      nom: "",
      prenom: "",
      email: "",
      telephone: "",
    });
    setEditingId(null);
    setErrors({});
  };

  return (
    <div style={{background: '#f8fafc', minHeight: '100vh'}}>
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">👥 Gestion des Clients</h1>
          <p className="page-subtitle">Ajoutez et gérez vos clients</p>
        </div>
      </div>

      <div className="container pb-5" style={{marginTop: '-30px'}}>
        <div className="modern-card mb-4">
          <div className="card-header">
            <i className="fas fa-plus-circle me-2"></i>
            {editingId ? "✏️ Modifier un Client" : "➕ Ajouter un Client"}
          </div>
          <div className="card-body form-modern">
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-3">
                  <label className="form-label">Nom *</label>
                  <input
                    type="text"
                    name="nom"
                    className={`form-control ${errors.nom ? 'is-invalid' : ''}`}
                    placeholder="Nom (lettres uniquement)"
                    value={form.nom}
                    onChange={handleChange}
                  />
                  {errors.nom && <div className="invalid-feedback">{errors.nom}</div>}
                </div>

                <div className="col-md-3">
                  <label className="form-label">Prénom *</label>
                  <input
                    type="text"
                    name="prenom"
                    className={`form-control ${errors.prenom ? 'is-invalid' : ''}`}
                    placeholder="Prénom (lettres uniquement)"
                    value={form.prenom}
                    onChange={handleChange}
                  />
                  {errors.prenom && <div className="invalid-feedback">{errors.prenom}</div>}
                </div>

                <div className="col-md-3">
                  <label className="form-label">Email *</label>
                  <input
                    type="email"
                    name="email"
                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                    placeholder="email@exemple.com"
                    value={form.email}
                    onChange={handleChange}
                  />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>

                <div className="col-md-2">
                  <label className="form-label">Téléphone *</label>
                  <input
                    type="text"
                    name="telephone"
                    className={`form-control ${errors.telephone ? 'is-invalid' : ''}`}
                    placeholder="0341234567"
                    value={form.telephone}
                    onChange={handleChange}
                    maxLength={10}
                  />
                  {errors.telephone && <div className="invalid-feedback">{errors.telephone}</div>}
                </div>

                <div className="col-md-1 d-flex align-items-end">
                  <button className="btn btn-success w-100">
                    {editingId ? "Modifier" : "Ajouter"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>

        <div className="modern-card">
          <div className="card-header">
            <i className="fas fa-list me-2"></i>Liste des Clients ({clients.length})
          </div>
          <div className="card-body p-0">
            <div className="table-responsive">
              <table className="table-modern table mb-0">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nom</th>
                    <th>Prénom</th>
                    <th>Email</th>
                    <th>Téléphone</th>
                    <th className="text-end">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {clients.map((c) => (
                    <tr key={c.id_client}>
                      <td><span className="badge bg-secondary">{c.id_client}</span></td>
                      <td className="fw-bold">{c.nom}</td>
                      <td>{c.prenom}</td>
                      <td>{c.email}</td>
                      <td>{c.telephone}</td>
                      <td className="text-end">
                        <button
                          className="btn btn-warning btn-sm"
                          onClick={() => handleEdit(c)}
                        >
                          ✏️ Modifier
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {clients.length === 0 && (
              <div className="text-center py-5 text-muted">
                <div className="fs-1 mb-2">👥</div>
                <p>Aucun client trouvé</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Client;
