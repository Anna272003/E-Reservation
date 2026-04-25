package reservation.repository;

import reservation.model.Reservation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface ReservationRepository extends JpaRepository<Reservation, Long> {
    
    // Requête JPQL explicite pour éviter les problèmes de nommage
    @Query("SELECT r FROM Reservation r WHERE r.client.id_client = :idClient")
    List<Reservation> findByClientId(@Param("idClient") Long idClient);
}