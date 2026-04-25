import jsPDF from "jspdf";

export const generateReservationPDF = (reservation) => {
  const doc = new jsPDF();
  
  // Colors
  const primaryColor = [5, 150, 105]; // Green
  const darkColor = [30, 41, 59];
  
  // Header
  doc.setFillColor(...primaryColor);
  doc.rect(0, 0, 210, 40, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont("helvetica", "bold");
  doc.text("COTISSE", 105, 20, { align: "center" });
  
  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.text("Plateforme de Transport", 105, 30, { align: "center" });
  
  // Title
  doc.setTextColor(...darkColor);
  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.text("RÉCÉPISSÉ DE RÉSERVATION", 105, 55, { align: "center" });
  
  // Reservation details
  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  
  const date = reservation.date_reservation 
    ? new Date(reservation.date_reservation).toLocaleDateString("fr-FR")
    : new Date().toLocaleDateString("fr-FR");
  
  // Client Info
  doc.setFillColor(240, 253, 244);
  doc.rect(15, 70, 180, 45, 'F');
  
  doc.setFont("helvetica", "bold");
  doc.text("INFORMATIONS CLIENT", 20, 80);
  
  doc.setFont("helvetica", "normal");
  doc.text(`Nom: ${reservation.client?.nom || ""} ${reservation.client?.prenom || ""}`, 20, 90);
  doc.text(`Email: ${reservation.client?.email || ""}`, 20, 98);
  doc.text(`Téléphone: ${reservation.client?.telephone || ""}`, 20, 106);
  
  // Trip Info
  doc.setFillColor(240, 253, 244);
  doc.rect(15, 120, 180, 50, 'F');

  doc.setFont("helvetica", "bold");
  doc.text("DÉTAILS DU TRAJET", 20, 130);

  doc.setFont("helvetica", "normal");
  const vehicule = reservation.place?.vehicule || (reservation.places && reservation.places.length > 0 ? reservation.places[0].vehicule : null);
  let placesList = reservation.places || (reservation.place ? [reservation.place] : []);
  // Create a copy and sort places by numero to avoid mutating original
  placesList = placesList.slice().sort((a, b) => a.numero - b.numero);
  const placeNumbers = placesList.map(p => p.numero).join(", ");
  const nombrePlaces = placesList.length;

  doc.text(`Véhicule: ${vehicule?.type || "-"} (${vehicule?.immatriculation || "-"})`, 20, 140);
  doc.text(`Places: ${placeNumbers || "-"}`, 20, 148);
  doc.text(`Nombre de places: ${nombrePlaces}`, 20, 156);
 doc.text(`Trajet: ${vehicule?.ville_depart || "-"} -> ${vehicule?.ville_arrivee || "-"}`, 20, 164);

  // Price Info
  const prixUnitaire = vehicule?.prix?.montant || 0;
  const totalPrix = prixUnitaire * nombrePlaces;

  doc.setFillColor(...primaryColor);
  doc.rect(15, 190, 180, 30, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text(`Prix unitaire: ${prixUnitaire} Ar`, 105, 200, { align: "center" });
  doc.text(`Nombre de places: ${nombrePlaces}`, 105, 208, { align: "center" });
  doc.text(`MONTANT TOTAL: ${totalPrix} Ar`, 105, 216, { align: "center" });
  
  // Footer
  doc.setTextColor(...darkColor);
  doc.setFontSize(10);
  doc.setFont("helvetica", "italic");
  doc.text(`Date de réservation: ${date}`, 105, 250, { align: "center" });
  doc.text(`Numéro de réservation: #${reservation.id_reservation}`, 105, 258, { align: "center" });
  
  doc.setFontSize(8);
  doc.text("Merci de votre confiance!", 105, 280, { align: "center" });
  
  // Save PDF
  doc.save(`Reservation_${reservation.id_reservation}.pdf`);
};

export default generateReservationPDF;