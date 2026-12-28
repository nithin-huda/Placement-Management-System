import axios from "axios";

const BASE_URL = "http://localhost:8080/placement";

export const getAllPlacements = () => axios.get(`${BASE_URL}/all`);

export const savePlacement = (placement) =>
  axios.post(`${BASE_URL}/save`, placement);

export const updatePlacement = (id, placement) =>
  axios.put(`${BASE_URL}/update/${id}`, placement);

export const deletePlacement = (id) =>
  axios.delete(`${BASE_URL}/delete/${id}`);