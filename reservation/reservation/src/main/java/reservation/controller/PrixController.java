package reservation.controller;

import org.springframework.web.bind.annotation.*;
import reservation.model.Prix;
import reservation.service.PrixService;

import java.util.List;

@RestController
@RequestMapping("/prix")
@CrossOrigin("*")
public class PrixController {

    private final PrixService prixService;

    public PrixController(PrixService prixService) {
        this.prixService = prixService;
    }

    @GetMapping
    public List<Prix> getAllPrix() {
        return prixService.getAllPrix();
    }

    @GetMapping("/{id}")
    public Prix getPrixById(@PathVariable Long id) {
        return prixService.getPrixById(id).orElseThrow(() -> new RuntimeException("Prix introuvable"));
    }

    @PostMapping
    public Prix createPrix(@RequestBody Prix prix) {
        return prixService.addPrix(prix);
    }

    @PutMapping("/{id}")
    public Prix updatePrix(@PathVariable Long id, @RequestBody Prix prix) {
        return prixService.updatePrix(id, prix);
    }

    @DeleteMapping("/{id}")
    public String deletePrix(@PathVariable Long id) {
        prixService.deletePrix(id);
        return "Prix supprimé avec succès";
    }
}