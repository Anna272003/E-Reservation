package reservation.service;

import reservation.model.Place;
import reservation.repository.PlaceRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PlaceService {

    private final PlaceRepository repository;

    public PlaceService(PlaceRepository repository) {
        this.repository = repository;
    }

    // ➕ AJOUT
    public Place save(Place place) {
        return repository.save(place);
    }

    // 📄 AFFICHER TOUT
    public List<Place> getAll() {
        return repository.findAll();
    }

    // 🔍 AFFICHER PAR ID
    public Place getById(Long id) {
        return repository.findById(id).orElseThrow();
    }

    // ✏️ UPDATE
    public Place update(Long id, Place place) {
        Place p = repository.findById(id).orElseThrow();

        p.setNumero(place.getNumero());
        p.setStatut(place.getStatut());
        p.setClient(place.getClient());
        p.setVehicule(place.getVehicule());

        return repository.save(p);
    }

    // ❌ DELETE
    public void delete(Long id) {
        repository.deleteById(id);
    }

    // 🚀 BONUS : PLACES DISPONIBLES
    public List<Place> getPlacesDisponibles() {
        return repository.findByStatut("libre");
    }

    // 📊 Compter les places par statut
    public long countByStatut(String statut) {
        return repository.findByStatut(statut).size();
    }

    // Récupérer les places par véhicule
    public List<Place> getByVehicule(Long idVehicule) {
        return repository.findByVehiculeId(idVehicule);
    }
    
    // Compter les places disponibles par véhicule
    public long countByVehiculeAndStatut(Long idVehicule, String statut) {
        return repository.countByVehiculeAndStatut(idVehicule, statut);
    }
}