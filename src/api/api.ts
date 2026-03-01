import axios from "axios";
import keycloak from "../keycloak";

export const api = axios.create({
  baseURL: "http://localhost:8081",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  async (config) => {
    if (keycloak.authenticated) {
      try {
        // 🔥 Refresh token if it will expire in 30 seconds
        await keycloak.updateToken(30);

        config.headers.Authorization = `Bearer ${keycloak.token}`;
      } catch (error) {
        console.error("Token refresh failed", error);
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);