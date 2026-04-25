package reservation.service;

import reservation.model.Utilisateur;
import reservation.repository.UtilisateurRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UtilisateurService {

    private final UtilisateurRepository repository;

    public UtilisateurService(UtilisateurRepository repository) {
        this.repository = repository;
    }

    // ➕ Ajouter un utilisateur (inscription)
    public Utilisateur save(Utilisateur utilisateur) {
        // Définir un type par défaut si non spécifié
        if (utilisateur.getTypeUtilisateur() == null) {
            utilisateur.setTypeUtilisateur(Utilisateur.TypeUtilisateur.CLIENT);
        }
        return repository.save(utilisateur);
    }

    // 📄 Afficher tous les utilisateurs
    public List<Utilisateur> getAll() {
        return repository.findAll();
    }

    // ✏️ Modifier un utilisateur
    public Utilisateur update(Long id, Utilisateur utilisateur) {
        Optional<Utilisateur> u = repository.findById(id);
        if (u.isPresent()) {
            Utilisateur existing = u.get();
            existing.setNom(utilisateur.getNom());
            existing.setPrenom(utilisateur.getPrenom());
            existing.setEmail(utilisateur.getEmail());
            existing.setMotDePasse(utilisateur.getMotDePasse());
            if (utilisateur.getTypeUtilisateur() != null) {
                existing.setTypeUtilisateur(utilisateur.getTypeUtilisateur());
            }
            return repository.save(existing);
        } else {
            return null;
        }
    }

    // ❌ Supprimer un utilisateur
    public void delete(Long id) {
        repository.deleteById(id);
    }
    
    // 🔍 Trouver par email
    public Optional<Utilisateur> findByEmail(String email) {
        return repository.findByEmail(email);
    }
}
