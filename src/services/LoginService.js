import axios from "axios";
import { getApiUrl } from "./apiConfig";

const BASE_URL = getApiUrl("login");

export const loginUser = async (loginData) => {
  return await axios.post(BASE_URL, loginData);
};