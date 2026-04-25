package reservation.service;

import reservation.model.Reservation;
import reservation.model.Client;
import reservation.model.Place;
import reservation.repository.ReservationRepository;
import reservation.repository.ClientRepository;
import reservation.repository.PlaceRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Date;
import java.util.HashSet;
import java.util.List;
import java.util.Optional;
import java.util.Set;

@Service
public class ReservationService {

    private final ReservationRepository reservationRepo;
    private final ClientRepository clientRepo;
    private final PlaceRepository placeRepo;

    public ReservationService(ReservationRepository reservationRepo, 
                              ClientRepository clientRepo,
                              PlaceRepository placeRepo) {
        this.reservationRepo = reservationRepo;
        this.clientRepo = clientRepo;
        this.placeRepo = placeRepo;
    }

    // Créer une nouvelle réservation avec plusieurs places
    @Transactional
    public Reservation creerReservation(Client client, List<Long> placeIds) {
        if (placeIds == null || placeIds.isEmpty()) {
            throw new RuntimeException("Aucune place sélectionnée");
        }

        // Récupérer toutes les places depuis la base
        List<Place> places = placeRepo.findAllById(placeIds);
        if (places.size() != placeIds.size()) {
            throw new RuntimeException("Certaines places sélectionnées sont invalides");
        }

        // Vérifier que toutes les places sont disponibles
        for (Place place : places) {
            String statutPlace = place.getStatut();
            if (statutPlace != null && "reserver".equalsIgnoreCase(statutPlace)) {
                throw new RuntimeException("La place " + place.getNumero() + " n'est pas disponible");
            }
        }

        // Vérifier que toutes les places appartiennent au même véhicule
        Place firstPlace = places.get(0);
        Long vehiculeId = firstPlace.getVehicule().getId_vehicule();
        for (Place place : places) {
            if (!place.getVehicule().getId_vehicule().equals(vehiculeId)) {
                throw new RuntimeException("Toutes les places doivent appartenir au même véhicule");
            }
        }

        // Créer ou récupérer le client (chercher par email pour éviter les doublons)
        Client clientFinal;
        if (client.getEmail() != null && !client.getEmail().isEmpty()) {
            Optional<Client> existingClient = clientRepo.findByEmail(client.getEmail());
            if (existingClient.isPresent()) {
                clientFinal = existingClient.get();
            } else {
                clientFinal = clientRepo.save(client);
            }
        } else {
            clientFinal = clientRepo.save(client);
        }

        // Créer la réservation
        Reservation reservation = new Reservation();
        reservation.setDate_reservation(new Date());
        reservation.setStatut("confirmée");
        reservation.setClient(clientFinal);
        reservation.setPlaces(new HashSet<>(places));

        Reservation savedReservation = reservationRepo.save(reservation);

        // Mettre à jour le statut de chaque place
        for (Place place : places) {
            place.setStatut("reserver");
            place.setClient(clientFinal);
            placeRepo.save(place);
        }

        return savedReservation;
    }

    // Récupérer toutes les réservations
    public List<Reservation> getAll() {
        return reservationRepo.findAll();
    }

    // Récupérer une réservation par ID
    public Optional<Reservation> getById(Long id) {
        return reservationRepo.findById(id);
    }

    // Annuler une réservation
    @Transactional
    public void annulerReservation(Long id) {
        Optional<Reservation> opt = reservationRepo.findById(id);
        if (opt.isPresent()) {
            Reservation reservation = opt.get();
            reservation.setStatut("annulée");
            reservationRepo.save(reservation);

            // Libérer toutes les places
            Set<Place> places = reservation.getPlaces();
            if (places != null && !places.isEmpty()) {
                for (Place place : places) {
                    place.setStatut("libre");
                    place.setClient(null);
                    placeRepo.save(place);
                }
            }
        }
    }

    // Récupérer les réservations par client
    public List<Reservation> getReservationsParClient(Long idClient) {
        return reservationRepo.findByClientId(idClient);
    }
}