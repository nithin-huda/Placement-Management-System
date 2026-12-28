import axios from "axios";
import { getApiUrl } from "./apiConfig";

const BASE_URL = getApiUrl("application");

export const saveApplication = (application) =>
  axios.post(`${BASE_URL}/save`, application);

export const getAllApplications = () =>
  axios.get(`${BASE_URL}/all`);

export const getApplicationById = (id) =>
  axios.get(`${BASE_URL}/${id}`);

export const updateApplication = (id, application) =>
  axios.put(`${BASE_URL}/update/${id}`, application);

export const deleteApplication = (id) =>
  axios.delete(`${BASE_URL}/delete/${id}`);

export const getApplicationsByUsn = (usn) =>
  axios.get(`${BASE_URL}/student/${usn}`);

// NEW METHOD
export const updateApplicationStatus = (id, status) =>
  axios.put(`${BASE_URL}/status/${id}?status=${status}`);