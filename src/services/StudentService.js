import axios from "axios";
import { getApiUrl } from "./apiConfig";

const BASE_URL = getApiUrl("student");

export const getAllStudents = () =>
  axios.get(`${BASE_URL}/all`);

export const saveStudent = (student) =>
  axios.post(`${BASE_URL}/save`, student);

export const updateStudent = (sid, student) =>
  axios.put(`${BASE_URL}/update/${sid}`, student);

export const deleteStudent = (sid) =>
  axios.delete(`${BASE_URL}/delete/${sid}`);

export const getStudentById = (sid) =>
  axios.get(`${BASE_URL}/${sid}`);

// NEW
export const getStudentByUserId = (userId) =>
  axios.get(`${BASE_URL}/user/${userId}`);