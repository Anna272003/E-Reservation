package reservation.model;

import jakarta.persistence.*;
import java.util.Date;
import java.util.HashSet;
import java.util.Set;

@Entity
public class Reservation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_reservation;

    @Temporal(TemporalType.DATE)
    private Date date_reservation;

    private String statut; // "confirmée", "annulée"

    // Relation avec Client
    @ManyToOne
    @JoinColumn(name = "id_client")
    private Client client;

    // Relation avec Place (plusieurs places possibles)
    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
        name = "reservation_place",
        joinColumns = @JoinColumn(name = "id_reservation"),
        inverseJoinColumns = @JoinColumn(name = "id_place")
    )
    private Set<Place> places = new HashSet<>();

    // Constructeurs
    public Reservation() {}

    public Reservation(Date date_reservation, String statut, Client client, Set<Place> places) {
        this.date_reservation = date_reservation;
        this.statut = statut;
        this.client = client;
        this.places = places;
    }

    // Getters et Setters
    public Long getId_reservation() { return id_reservation; }
    public void setId_reservation(Long id_reservation) { this.id_reservation = id_reservation; }

    public Date getDate_reservation() { return date_reservation; }
    public void setDate_reservation(Date date_reservation) { this.date_reservation = date_reservation; }

    public String getStatut() { return statut; }
    public void setStatut(String statut) { this.statut = statut; }

    public Client getClient() { return client; }
    public void setClient(Client client) { this.client = client; }

    public Set<Place> getPlaces() { return places; }
    public void setPlaces(Set<Place> places) { this.places = places; }
}