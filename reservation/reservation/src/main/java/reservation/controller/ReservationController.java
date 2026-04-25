package reservation.controller;

import reservation.model.Reservation;
import reservation.model.Client;
import reservation.model.Place;
import reservation.service.ReservationService;
import reservation.service.ClientService;
import reservation.service.PlaceService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reservations")
@CrossOrigin("*")
public class ReservationController {

    private final ReservationService reservationService;
    private final ClientService clientService;
    private final PlaceService placeService;

    public ReservationController(ReservationService reservationService,
                                 ClientService clientService,
                                 PlaceService placeService) {
        this.reservationService = reservationService;
        this.clientService = clientService;
        this.placeService = placeService;
    }

    // Créer une réservation
    @PostMapping
    public ResponseEntity<?> creerReservation(@RequestBody Map<String, Object> payload) {
        try {
            // Extraire les données du client
            Client client = new Client();
            client.setNom((String) payload.get("nom"));
            client.setPrenom((String) payload.get("prenom"));
            client.setEmail((String) payload.get("email"));
            client.setTelephone((String) payload.get("telephone"));

            // Extraire la liste des IDs de places
            Object idPlacesObj = payload.get("idPlaces");
            if (idPlacesObj == null) {
                return ResponseEntity.badRequest().body(Map.of("error", "Aucune place sélectionnée"));
            }

            // Convertir la liste d'IDs en List<Long> de manière sûre
            List<Long> placeIds = new java.util.ArrayList<>();
            if (idPlacesObj instanceof List) {
                for (Object idObj : (List<?>) idPlacesObj) {
                    if (idObj instanceof Number) {
                        placeIds.add(((Number) idObj).longValue());
                    } else if (idObj instanceof String) {
                        placeIds.add(Long.parseLong((String) idObj));
                    } else {
                        return ResponseEntity.badRequest().body(Map.of("error", "Format d'ID de place invalide"));
                    }
                }
            } else {
                return ResponseEntity.badRequest().body(Map.of("error", "idPlaces doit être une liste"));
            }

            // Créer la réservation
            Reservation reservation = reservationService.creerReservation(client, placeIds);

            return ResponseEntity.ok(reservation);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Erreur lors du traitement des données: " + e.getMessage()));
        }
    }

    // Récupérer toutes les réservations
    @GetMapping
    public List<Reservation> getAll() {
        return reservationService.getAll();
    }

    // Récupérer une réservation par ID
    @GetMapping("/{id}")
    public ResponseEntity<Reservation> getById(@PathVariable Long id) {
        return reservationService.getById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // Annuler une réservation
    @PutMapping("/annuler/{id}")
    public ResponseEntity<?> annulerReservation(@PathVariable Long id) {
        try {
            reservationService.annulerReservation(id);
            return ResponseEntity.ok(Map.of("message", "Réservation annulée avec succès"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    // Rechercher des véhicules par trajet
    @GetMapping("/vehicules")
    public ResponseEntity<?> rechercherVehicules(
            @RequestParam String ville_depart,
            @RequestParam String ville_arrivee) {
        // Logique à implémenter dans le VehiculeService
        return ResponseEntity.ok("À implémenter");
    }
}