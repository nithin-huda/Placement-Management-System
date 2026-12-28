import axios from "axios";
import { getApiUrl } from "./apiConfig";

const BASE_URL = getApiUrl("certificate");

export const getAllCertificates = () =>
  axios.get(`${BASE_URL}/all`);

export const saveCertificate = (certificate) =>
  axios.post(`${BASE_URL}/save`, certificate);

export const updateCertificate = (id, certificate) =>
  axios.put(`${BASE_URL}/update/${id}`, certificate);

export const deleteCertificate = (id) =>
  axios.delete(`${BASE_URL}/delete/${id}`);

export const getCertificateById = (id) =>
  axios.get(`${BASE_URL}/${id}`);