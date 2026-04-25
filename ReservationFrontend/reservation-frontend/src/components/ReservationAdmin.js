import React, { useEffect, useState } from "react";
import { getReservations, annulerReservation } from "../services/ReservationService";
import { generateReservationPDF } from "../services/PdfService";

function ReservationAdmin() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReservations();
  }, []);

  const loadReservations = () => {
    getReservations()
      .then((res) => {
        setReservations(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erreur:", err);
        setLoading(false);
      });
  };

  const handleAnnuler = (id) => {
    if (window.confirm("Voulez-vous vraiment annuler cette réservation?")) {
      annulerReservation(id)
        .then(() => {
          loadReservations();
          alert("Réservation annulée!");
        })
        .catch((err) => {
          alert("Erreur: " + err.message);
        });
    }
  };

  const handleGeneratePDF = (reservation) => {
    generateReservationPDF(reservation);
  };

  const reservationsByVehicle = reservations.reduce((acc, r) => {
    const firstPlace = r.places && r.places.length > 0 ? r.places[0] : null;
    const vehicule = firstPlace?.vehicule;

    if (vehicule) {
      const key = `${vehicule.type}-${vehicule.immatriculation}`;

      if (!acc[key]) {
        acc[key] = {
          vehicule: vehicule,
          reservations: []
        };
      }

      acc[key].reservations.push(r);
    }

    return acc;
  }, {});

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
    <div style={{ background: '#f8fafc', minHeight: '100vh' }}>
      <div className="page-header">
        <div className="container">
          <h1 className="page-title">🎫 Gestion des Réservations</h1>
          <p className="page-subtitle">Suivez toutes vos réservations</p>
        </div>
      </div>

      <div className="container pb-5" style={{ marginTop: '-30px' }}>
        {Object.entries(reservationsByVehicle).map(([key, group]) => (
          <div key={key} className="modern-card mb-4">
            <div className="card-header">
              <i className="fas fa-car me-2"></i>
              Véhicule {group.vehicule.type} ({group.vehicule.immatriculation})
            </div>

            <div className="card-body p-0">
              <div className="table-responsive">
                <table className="table-modern table mb-0">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Date</th>
                      <th>Client</th>
                      <th>Places</th>
                      <th>Statut</th>
                      <th className="text-end">Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {group.reservations.map((r) => {
                      const placesArray = (r.places || [])
                        .slice()
                        .sort((a, b) => a.numero - b.numero);

                      const placeNumbers = placesArray.map(p => p.numero).join(", ");

                      return (
                        <tr key={r.id_reservation}>
                          <td>
                            <span className="badge bg-secondary">
                              {r.id_reservation}
                            </span>
                          </td>

                          <td>
                            {r.date_reservation
                              ? new Date(r.date_reservation).toLocaleDateString("fr-FR")
                              : "-"}
                          </td>

                          <td>
                            <div className="fw-bold">
                              {r.client?.nom} {r.client?.prenom}
                            </div>
                            <small className="text-muted">
                              {r.client?.email}
                            </small>
                          </td>

                          <td>
                            <span className="badge badge-info-modern">
                              Places: {placeNumbers}
                            </span>
                          </td>

                          <td>
                            <span
                              className={`badge ${
                                r.statut === "confirmée"
                                  ? "badge-success-modern"
                                  : "badge-warning-modern"
                              }`}
                            >
                              {r.statut || "En attente"}
                            </span>
                          </td>

                          <td className="text-end">
                            <button
                              className="btn btn-danger btn-sm me-2"
                              onClick={() => handleAnnuler(r.id_reservation)}
                            >
                              ❌
                            </button>

                            <button
                              className="btn btn-success btn-sm"
                              onClick={() => handleGeneratePDF(r)}
                              title="Générer PDF"
                            >
                              📄 PDF
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>

                </table>
              </div>
            </div>
          </div>
        ))}

        {reservations.length === 0 && (
          <div className="text-center py-5 text-muted">
            <div className="fs-1 mb-2">🎫</div>
            <p>Aucune réservation trouvée</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ReservationAdmin;