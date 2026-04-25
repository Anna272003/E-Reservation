import axios from "axios";

const API_URL = "http://localhost:8080/vehicules";

export const getVehicules = () => axios.get(API_URL);

export const addVehicule = (vehicule) => axios.post(API_URL, vehicule);

export const updateVehicule = (id, vehicule) =>
  axios.put(`${API_URL}/${id}`, vehicule);

export const deleteVehicule = (id) => axios.delete(`${API_URL}/${id}`);
