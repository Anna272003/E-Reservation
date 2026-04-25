package reservation.model;

import jakarta.persistence.*;

@Entity
public class Vehicule {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_vehicule;

    private String immatriculation;
    private String couleur;
    private String type;
    private int capacite;
    private String ville_depart;
    private String ville_arrivee;
    private String nom_chauffeur;
    private String telephone_chauffeur;

    @ManyToOne
    @JoinColumn(name = "id_prix")
    private Prix prix;

    public Vehicule() {}

    // GETTERS ET SETTERS
    public Long getId_vehicule() { return id_vehicule; }
    public void setId_vehicule(Long id_vehicule) { this.id_vehicule = id_vehicule; }

    public String getImmatriculation() { return immatriculation; }
    public void setImmatriculation(String immatriculation) { this.immatriculation = immatriculation; }

    public String getCouleur() { return couleur; }
    public void setCouleur(String couleur) { this.couleur = couleur; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public int getCapacite() { return capacite; }
    public void setCapacite(int capacite) { this.capacite = capacite; }

    public String getVille_depart() { return ville_depart; }
    public void setVille_depart(String ville_depart) { this.ville_depart = ville_depart; }

    public String getVille_arrivee() { return ville_arrivee; }
    public void setVille_arrivee(String ville_arrivee) { this.ville_arrivee = ville_arrivee; }

    public String getNom_chauffeur() { return nom_chauffeur; }
    public void setNom_chauffeur(String nom_chauffeur) { this.nom_chauffeur = nom_chauffeur; }

    public String getTelephone_chauffeur() { return telephone_chauffeur; }
    public void setTelephone_chauffeur(String telephone_chauffeur) { this.telephone_chauffeur = telephone_chauffeur; }

    public Prix getPrix() { return prix; }
    public void setPrix(Prix prix) { this.prix = prix; }
}