package reservation.controller;

import reservation.model.Vehicule;
import reservation.model.Place;
import reservation.service.VehiculeService;
import reservation.service.PlaceService;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/vehicules")
@CrossOrigin("*")
public class VehiculeController {

    private final VehiculeService service;
    private final PlaceService placeService;

    public VehiculeController(VehiculeService service, PlaceService placeService) {
        this.service = service;
        this.placeService = placeService;
    }

    // 📄 AFFICHER TOUS
    @GetMapping
    public List<Map<String, Object>> getAll() {
        List<Vehicule> vehicules = service.getAll();
        return vehicules.stream().map(v -> {
            Map<String, Object> map = new HashMap<>();
            map.put("id_vehicule", v.getId_vehicule());
            map.put("immatriculation", v.getImmatriculation());
            map.put("couleur", v.getCouleur());
            map.put("type", v.getType());
            map.put("capacite", v.getCapacite());
            map.put("ville_depart", v.getVille_depart());
            map.put("ville_arrivee", v.getVille_arrivee());
            map.put("nom_chauffeur", v.getNom_chauffeur());
            map.put("telephone_chauffeur", v.getTelephone_chauffeur());
            map.put("prix", v.getPrix());
            // Ajouter les places
            List<Place> places = placeService.getByVehicule(v.getId_vehicule());
            map.put("places", places);
            return map;
        }).toList();
    }

    // 🔍 RECHERCHER PAR TRAJET
    @GetMapping("/recherche")
    public List<Vehicule> rechercherParTrajet(
            @RequestParam String ville_depart,
            @RequestParam String ville_arrivee) {
        return service.rechercherParTrajet(ville_depart, ville_arrivee);
    }

    // ➕ AJOUTER VÉHICULE + GÉNÉRATION AUTOMATIQUE DES PLACES
    @PostMapping
    public Vehicule create(@RequestBody Vehicule vehicule) {
        Vehicule savedVehicule = service.save(vehicule);
        
        // Générer automatiquement les places selon la capacité
        if (savedVehicule.getCapacite() > 0) {
            for (int i = 1; i <= savedVehicule.getCapacite(); i++) {
                Place place = new Place();
                place.setNumero(i);
                place.setStatut("libre");
                place.setVehicule(savedVehicule);
                placeService.save(place);
            }
        }
        
        return savedVehicule;
    }

    // ✏️ MODIFIER
    @PutMapping("/{id}")
    public Vehicule update(@PathVariable Long id, @RequestBody Map<String, Object> payload) {
        // Extraire l'ID du prix si présent
        Long idPrix = null;
        if (payload.containsKey("id_prix") && payload.get("id_prix") != null) {
            idPrix = ((Number) payload.get("id_prix")).longValue();
        }
        
        // Supprimer id_prix du payload pour éviter les problèmes de mapping
        payload.remove("id_prix");
        
        return service.update(id, payload, idPrix);
    }

    // ❌ SUPPRIMER
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}