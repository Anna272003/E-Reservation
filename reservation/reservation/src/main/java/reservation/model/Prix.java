package reservation.model;

import jakarta.persistence.*;

@Entity
public class Prix {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id_prix;

    private double montant;

    public Prix() {}

    public Prix(double montant) { this.montant = montant; }

    public Long getId_prix() { return id_prix; }
    public void setId_prix(Long id_prix) { this.id_prix = id_prix; }

    public double getMontant() { return montant; }
    public void setMontant(double montant) { this.montant = montant; }
}