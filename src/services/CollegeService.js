import axios from "axios";

const BASE_URL = "http://localhost:8080/college";

export const getAllColleges = () =>
  axios.get(`${BASE_URL}/all`);

export const saveCollege = (college) =>
  axios.post(`${BASE_URL}/save`, college);

export const updateCollege = (id, college) =>
  axios.put(`${BASE_URL}/update/${id}`, college);

export const deleteCollege = (id) =>
  axios.delete(`${BASE_URL}/delete/${id}`);

export const getCollegeById = (id) =>
  axios.get(`${BASE_URL}/${id}`);