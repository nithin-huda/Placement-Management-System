import axios from "axios";

const BASE_URL = "http://localhost:8080/login";

export const loginUser = async (loginData) => {
  return await axios.post(BASE_URL, loginData);
};