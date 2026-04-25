package reservation.controller;

import reservation.model.Utilisateur;
import reservation.service.UtilisateurService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/utilisateurs")
public class UtilisateurController {

    private final UtilisateurService service;

    public UtilisateurController(UtilisateurService service) {
        this.service = service;
    }

    // ➕ AJOUT (INSCRIPTION)
    @PostMapping
    public Utilisateur create(@RequestBody Utilisateur utilisateur) {
        return service.save(utilisateur);
    }

    // 📄 AFFICHER TOUS
    @GetMapping
    public List<Utilisateur> getAll() {
        return service.getAll();
    }

    // ✏️ MODIFIER
    @PutMapping("/{id}")
    public Utilisateur update(@PathVariable Long id, @RequestBody Utilisateur utilisateur) {
        return service.update(id, utilisateur);
    }

    // ❌ SUPPRIMER
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
    
    // 🔍 Trouver par email
    @GetMapping("/email/{email}")
    public Utilisateur findByEmail(@PathVariable String email) {
        return service.findByEmail(email).orElse(null);
    }
}
