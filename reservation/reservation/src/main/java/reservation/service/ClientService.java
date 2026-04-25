package reservation.service;

import reservation.model.Client;
import reservation.repository.ClientRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ClientService {

    private final ClientRepository repository;

    public ClientService(ClientRepository repository) {
        this.repository = repository;
    }

    // ➕ AJOUT
    public Client save(Client client) {
        return repository.save(client);
    }

    // 📄 AFFICHER
    public List<Client> getAll() {
        return repository.findAll();
    }

    // ✏️ UPDATE
    public Client update(Long id, Client client) {
        Client c = repository.findById(id).orElseThrow();
        c.setNom(client.getNom());
        c.setPrenom(client.getPrenom());
        c.setEmail(client.getEmail());
        c.setTelephone(client.getTelephone());
        return repository.save(c);
    }

    // ❌ DELETE
    public void delete(Long id) {
        repository.deleteById(id);
    }
}