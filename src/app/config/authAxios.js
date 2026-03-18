import axios from "axios";

export const authAxios = axios.create({
    baseURL: `${import.meta.env.VITE_BASE_URL}`,
    "Access-Control-Allow-Origin": "*",
    Accept : "application/json",
})