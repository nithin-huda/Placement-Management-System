import axios from "axios";
import { getApiUrl } from "./apiConfig";

const BASE_URL = getApiUrl("register");

export const registerUser = async (user) => {
    return await axios.post(BASE_URL, user);
};