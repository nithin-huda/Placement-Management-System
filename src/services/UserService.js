import axios from "axios";

const BASE_URL = "http://localhost:8080/user";

export const getAllUsers = () =>
  axios.get(`${BASE_URL}/all`);

export const saveUser = (user) =>
  axios.post(`${BASE_URL}/save`, user);

export const updateUser = (id, user) =>
  axios.put(`${BASE_URL}/update/${id}`, user);

export const deleteUser = (id) =>
  axios.delete(`${BASE_URL}/delete/${id}`);

export const getUserById = (id) =>
  axios.get(`${BASE_URL}/${id}`);