import axios from "axios";

const BASE_URL = "http://localhost:8080/admin";

export const getAllAdmins = () => {
  return axios.get(`${BASE_URL}/all`);
};

export const saveAdmin = (admin) => {
  return axios.post(`${BASE_URL}/save`, admin);
};

export const updateAdmin = (id, admin) => {
  return axios.put(`${BASE_URL}/update/${id}`, admin);
};

export const deleteAdmin = (id) => {
  return axios.delete(`${BASE_URL}/delete/${id}`);
};