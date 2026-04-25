import axios from "axios";

const API_URL = "http://localhost:8080/api/reservations";

export const creerReservation = (data) => {
    return axios.post(API_URL, data);
};

export const getReservations = () => {
    return axios.get(API_URL);
};

export const annulerReservation = (id) => {
    return axios.put(`${API_URL}/annuler/${id}`);
};