import API from "./axios";

// REGISTER
export const register = (data) => API.post("/auth/register", data);

// LOGIN
export const login = (data) => API.post("/auth/login", data);
