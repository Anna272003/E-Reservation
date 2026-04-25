package reservation.controller;

import reservation.model.*;
import reservation.service.*;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin("*")
public class DashboardController {

    private final ClientService clientService;
    private final VehiculeService vehiculeService;
    private final PlaceService placeService;
    private final ReservationService reservationService;

    public DashboardController(ClientService clientService,
                                VehiculeService vehiculeService,
                                PlaceService placeService,
                                ReservationService reservationService) {
        this.clientService = clientService;
        this.vehiculeService = vehiculeService;
        this.placeService = placeService;
        this.reservationService = reservationService;
    }

    // 📊 STATISTIQUES DU DASHBOARD
    @GetMapping("/stats")
    public Map<String, Object> getStats() {
        Map<String, Object> stats = new HashMap<>();

        // Nombre de clients
        stats.put("nombreClients", clientService.getAll().size());

        // Nombre de véhicules
        stats.put("nombreVehicules", vehiculeService.getAll().size());

        // Nombre de réservations
        stats.put("nombreReservations", reservationService.getAll().size());

        // Nombre de places disponibles
        long placesLibres = placeService.countByStatut("libre");
        stats.put("placesDisponibles", placesLibres);

        return stats;
    }
}