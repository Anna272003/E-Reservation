import axios from "axios";

const API_URL = "http://localhost:8080/prix";

export const getPrix = () => axios.get(API_URL);

export const addPrix = (prix) => axios.post(API_URL, prix);

export const updatePrix = (id, prix) => axios.put(`${API_URL}/${id}`, prix);

export const deletePrix = (id) => axios.delete(`${API_URL}/${id}`);
