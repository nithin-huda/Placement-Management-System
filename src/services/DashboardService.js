import axios from "axios";
import { getApiUrl } from "./apiConfig";

const STUDENT_URL = getApiUrl("student");
const USER_URL = getApiUrl("user");
const COLLEGE_URL = getApiUrl("college");
const PLACEMENT_URL = getApiUrl("placement");
const CERTIFICATE_URL = getApiUrl("certificate");
const RECRUITER_URL = getApiUrl("recruiter");

export const getStudents = () =>
  axios.get(`${STUDENT_URL}/all`);

export const getUsers = () =>
  axios.get(`${USER_URL}/all`);

export const getColleges = () =>
  axios.get(`${COLLEGE_URL}/all`);

export const getPlacements = () =>
  axios.get(`${PLACEMENT_URL}/all`);

export const getCertificates = () =>
  axios.get(`${CERTIFICATE_URL}/all`);

export const getRecruiters = () =>
  axios.get(`${RECRUITER_URL}/all`); // Add this