package reservation.repository;

import reservation.model.Place;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface PlaceRepository extends JpaRepository<Place, Long> {
    
    // Trouver les places par véhicule avec query explicite
    @Query("SELECT p FROM Place p WHERE p.vehicule.id_vehicule = :idVehicule")
    List<Place> findByVehiculeId(@Param("idVehicule") Long idVehicule);
    
    // Trouver les places par statut
    List<Place> findByStatut(String statut);
    
    // Compter les places par véhicule et statut avec query explicite
    @Query("SELECT COUNT(p) FROM Place p WHERE p.vehicule.id_vehicule = :idVehicule AND p.statut = :statut")
    long countByVehiculeAndStatut(@Param("idVehicule") Long idVehicule, @Param("statut") String statut);
}
