package reservation.service;

import reservation.model.Vehicule;
import reservation.model.Prix;
import reservation.repository.VehiculeRepository;
import reservation.repository.PrixRepository;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class VehiculeService {

    private final VehiculeRepository vehiculeRepo;
    private final PrixRepository prixRepo;

    public VehiculeService(VehiculeRepository vehiculeRepo, PrixRepository prixRepo) {
        this.vehiculeRepo = vehiculeRepo;
        this.prixRepo = prixRepo;
    }

    // Récupérer tous les véhicules
    public List<Vehicule> getAll() {
        return vehiculeRepo.findAll();
    }

    // Rechercher des véhicules par trajet
    public List<Vehicule> rechercherParTrajet(String villeDepart, String villeArrivee) {
        return vehiculeRepo.findAll().stream()
            .filter(v -> v.getVille_depart() != null && v.getVille_arrivee() != null)
            .filter(v -> v.getVille_depart().equalsIgnoreCase(villeDepart) 
                      && v.getVille_arrivee().equalsIgnoreCase(villeArrivee))
            .toList();
    }

    // Créer un véhicule et générer automatiquement les places
    public Vehicule save(Vehicule vehicule) {
        Vehicule savedVehicule = vehiculeRepo.save(vehicule);
        return savedVehicule;
    }

    // Mettre à jour un véhicule
    public Vehicule update(Long id, Map<String, Object> vehiculeDetails, Long idPrix) {
        Vehicule vehicule = vehiculeRepo.findById(id)
            .orElseThrow(() -> new RuntimeException("Véhicule non trouvé avec l'id: " + id));
        
        // Mettre à jour les champs simples
        if (vehiculeDetails.containsKey("immatriculation")) {
            vehicule.setImmatriculation((String) vehiculeDetails.get("immatriculation"));
        }
        if (vehiculeDetails.containsKey("couleur")) {
            vehicule.setCouleur((String) vehiculeDetails.get("couleur"));
        }
        if (vehiculeDetails.containsKey("type")) {
            vehicule.setType((String) vehiculeDetails.get("type"));
        }
        if (vehiculeDetails.containsKey("capacite")) {
            vehicule.setCapacite(((Number) vehiculeDetails.get("capacite")).intValue());
        }
        if (vehiculeDetails.containsKey("ville_depart")) {
            vehicule.setVille_depart((String) vehiculeDetails.get("ville_depart"));
        }
        if (vehiculeDetails.containsKey("ville_arrivee")) {
            vehicule.setVille_arrivee((String) vehiculeDetails.get("ville_arrivee"));
        }
        if (vehiculeDetails.containsKey("nom_chauffeur")) {
            vehicule.setNom_chauffeur((String) vehiculeDetails.get("nom_chauffeur"));
        }
        if (vehiculeDetails.containsKey("telephone_chauffeur")) {
            vehicule.setTelephone_chauffeur((String) vehiculeDetails.get("telephone_chauffeur"));
        }
        
        // Mettre à jour la relation avec Prix
        if (idPrix != null) {
            Prix prix = prixRepo.findById(idPrix)
                .orElseThrow(() -> new RuntimeException("Prix non trouvé avec l'id: " + idPrix));
            vehicule.setPrix(prix);
        } else if (vehiculeDetails.containsKey("prix") && vehiculeDetails.get("prix") == null) {
            // Si prix est explicitement null, le retirer
            vehicule.setPrix(null);
        }
        
        return vehiculeRepo.save(vehicule);
    }

    // Supprimer un véhicule
    public void delete(Long id) {
        vehiculeRepo.deleteById(id);
    }
}