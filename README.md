#  Système de Réservation

##  Description

Application web complète de gestion de réservations avec une architecture **Frontend / Backend** :

* 🔹 **Frontend** : interface utilisateur développée en React
* 🔹 **Backend** : API REST développée avec Spring Boot

---

## Structure du Projet

###  Backend (Spring Boot)

 Dossier : `reservation/reservation/`
 Langage : Java
 Framework : Spring Boot

####  Fonctionnalités :

* Gestion des utilisateurs (clients, administrateurs)
* Gestion des véhicules
* Gestion des places
* Système de réservation
* Gestion des tarifs
* Génération de PDF

---

### Frontend (React)

 Dossier : `ReservationFrontend/reservation-frontend/`
 Langage : JavaScript
 Framework : React

####  Fonctionnalités :

* Interface utilisateur intuitive
* Tableau de bord administrateur
* Inscription & connexion
* Recherche et filtrage
* Affichage des véhicules et des places disponibles

---

##  Technologies Utilisées

### Backend

* Spring Boot
* Spring Data JPA
* Spring MVC
* Hibernate
* Base de données (configurée dans `application.properties`)

###  Frontend

* React
* React Router
* Axios (appels API)
* HTML / CSS

---

##  Installation et Lancement

###  Backend

```bash
cd reservation/reservation
mvn spring-boot:run
```

---

###  Frontend

```bash
cd ReservationFrontend/reservation-frontend
npm install
npm start
```

---

##  Prérequis

Avant de lancer le projet, assure-toi d’avoir installé :

* Java JDK
* Maven
* Node.js & npm
* Une base de données (MySQL, PostgreSQL…)

---

Ce projet est à usage éducatif.
