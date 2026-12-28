import axios from "axios";

const BASE_URL = "http://localhost:8080/register";

export const registerUser = async (user) => {
    return await axios.post(BASE_URL, user);
};