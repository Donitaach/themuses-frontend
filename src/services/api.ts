// import axios
import axios from "axios";

/**
 * axios global instance
 */
const api = axios.create({

  /**
   * backend laravel
   */
  baseURL: "http://127.0.0.1:8000/api",

  /**
   * penting untuk sanctum
   */
  withCredentials: true,

  /**
   * default headers
   */
  headers: {

    Accept: "application/json",

    "Content-Type": "application/json",
  },
});

/**
 * interceptor request
 * otomatis kirim token login
 */
api.interceptors.request.use((config) => {

  /**
   * ambil token
   */
  const token = localStorage.getItem("token");

  /**
   * kalau token ada
   */
  if (token) {

    /**
     * kirim bearer token
     */
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;

