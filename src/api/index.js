import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/posts";
const API_BASE_URL = API_URL.replace(/\/posts\/?$/, "");
const api = axios.create({ withCredentials: true });

export const fetchPosts = () => api.get(API_URL);

export const createPost = (post) => api.post(API_URL, post);

export const registerAccount = (account) =>
  api.post(`${API_BASE_URL}/auth/register`, account);

export const loginAccount = (credentials) =>
  api.post(`${API_BASE_URL}/auth/login`, credentials);

export const fetchCurrentUser = () => api.get(`${API_BASE_URL}/auth/me`);

export const logoutAccount = () => api.post(`${API_BASE_URL}/auth/logout`);
