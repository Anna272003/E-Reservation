package reservation.service;

import org.springframework.stereotype.Service;
import reservation.model.Prix;
import reservation.repository.PrixRepository;

import java.util.List;
import java.util.Optional;

@Service
public class PrixService {

    private final PrixRepository prixRepository;

    public PrixService(PrixRepository prixRepository) {
        this.prixRepository = prixRepository;
    }

    public List<Prix> getAllPrix() {
        return prixRepository.findAll();
    }

    public Optional<Prix> getPrixById(Long id) {
        return prixRepository.findById(id);
    }

    public Prix addPrix(Prix prix) {
        return prixRepository.save(prix);
    }

    public Prix updatePrix(Long id, Prix prixDetails) {
        Prix prix = prixRepository.findById(id).orElseThrow(() -> new RuntimeException("Prix introuvable"));
        prix.setMontant(prixDetails.getMontant());
        return prixRepository.save(prix);
    }

    public void deletePrix(Long id) {
        prixRepository.deleteById(id);
    }
}
