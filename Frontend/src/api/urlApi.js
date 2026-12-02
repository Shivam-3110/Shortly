import axios from "axios";

//const BASE = "http://localhost:3000/api/url";
const BASE = import.meta.env.VITE_BASE_URL
export const createUrl = (url) => axios.post(BASE, { url });
export const getAllUrls = () => axios.get(BASE);
export const deleteUrl = (id) => axios.delete(`${BASE}/${id}`);
