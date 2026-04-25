package reservation.controller;

import reservation.model.Place;
import reservation.service.PlaceService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/place")
@CrossOrigin("*")
public class PlaceController {

    private final PlaceService service;

    public PlaceController(PlaceService service) {
        this.service = service;
    }

    // ➕ AJOUT
    @PostMapping
    public Place create(@RequestBody Place place) {
        return service.save(place);
    }

    // 📄 AFFICHER TOUTES LES PLACES
    @GetMapping
    public List<Place> getAll() {
        return service.getAll();
    }

    // 🔍 AFFICHER PAR ID
    @GetMapping("/{id}")
    public Place getById(@PathVariable Long id) {
        return service.getById(id);
    }

    // ✏️ MODIFIER
    @PutMapping("/{id}")
    public Place update(@PathVariable Long id, @RequestBody Place place) {
        return service.update(id, place);
    }

    // ❌ SUPPRIMER
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }

    // 🚀 BONUS : PLACES DISPONIBLES
    @GetMapping("/disponibles")
    public List<Place> getPlacesDisponibles() {
        return service.getPlacesDisponibles();
    }

    // 📊 Dashboard : Compter les places disponibles
    @GetMapping("/count/disponibles")
    public long countPlacesDisponibles() {
        return service.countByStatut("libre");
    }
}