package reservation.controller;

import reservation.model.Client;
import reservation.service.ClientService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/clients")
@CrossOrigin("*")
public class ClientController {

    private final ClientService service;

    public ClientController(ClientService service) {
        this.service = service;
    }

    // ➕ AJOUT (INSCRIPTION)
    @PostMapping
    public Client create(@RequestBody Client client) {
        return service.save(client);
    }

    // 📄 AFFICHER TOUS
    @GetMapping
    public List<Client> getAll() {
        return service.getAll();
    }

    // ✏️ MODIFIER
    @PutMapping("/{id}")
    public Client update(@PathVariable Long id, @RequestBody Client client) {
        return service.update(id, client);
    }

    // ❌ SUPPRIMER
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}