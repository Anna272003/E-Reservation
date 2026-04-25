package reservation.model;

import jakarta.persistence.*;

@Entity
public class Place {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_place;

    private int numero;
    private String statut;

    // 🔗 relation avec Client
    @ManyToOne
    @JoinColumn(name = "id_client")
    private Client client;

    // 🔗 relation avec Vehicule
    @ManyToOne
    @JoinColumn(name = "id_vehicule")
    private Vehicule vehicule;

    // 🔹 CONSTRUCTEUR VIDE
    public Place() {}

    // 🔹 CONSTRUCTEUR AVEC PARAMÈTRES
    public Place(int numero, String statut, Client client, Vehicule vehicule) {
        this.numero = numero;
        this.statut = statut;
        this.client = client;
        this.vehicule = vehicule;
    }

    // 🔹 GETTERS ET SETTERS

    public Long getId_place() {
        return id_place;
    }

    public void setId_place(Long id_place) {
        this.id_place = id_place;
    }

    public int getNumero() {
        return numero;
    }

    public void setNumero(int numero) {
        this.numero = numero;
    }

    public String getStatut() {
        return statut;
    }

    public void setStatut(String statut) {
        this.statut = statut;
    }

    public Client getClient() {
        return client;
    }

    public void setClient(Client client) {
        this.client = client;
    }

    public Vehicule getVehicule() {
        return vehicule;
    }

    public void setVehicule(Vehicule vehicule) {
        this.vehicule = vehicule;
    }
}
