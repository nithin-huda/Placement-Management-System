import axios from "axios";
import { getApiUrl } from "./apiConfig";

const BASE_URL = getApiUrl("recruiter");

export const getAllRecruiters = () => {
  return axios.get(`${BASE_URL}/all`);
};

export const getRecruiterById = (id) => {
  return axios.get(`${BASE_URL}/${id}`);
};

export const saveRecruiter = (recruiter) => {
  return axios.post(`${BASE_URL}/save`, recruiter);
};

export const updateRecruiter = (id, recruiter) => {
  return axios.put(`${BASE_URL}/update/${id}`, recruiter);
};

export const deleteRecruiter = (id) => {
  return axios.delete(`${BASE_URL}/delete/${id}`);
};