import axios from "axios";

const STUDENT_URL = "http://localhost:8080/student";
const USER_URL = "http://localhost:8080/user";
const COLLEGE_URL = "http://localhost:8080/college";
const PLACEMENT_URL = "http://localhost:8080/placement";
const CERTIFICATE_URL = "http://localhost:8080/certificate";
const RECRUITER_URL = "http://localhost:8080/recruiter"; // Add this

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