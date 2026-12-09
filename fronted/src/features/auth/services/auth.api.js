import axios from "axios";

// Axios instance
const API = axios.create({
  baseURL: "http://localhost:3000/api/auth",
  withCredentials: true,
});

export async function register({ username, email, password }) {
  const res = await API.post("/register", {
    username,
    email,
    password,
  });

  return res.data;
}

export async function login({ email, password }) {
  const res = await API.post("/login", {
    email,
    password,
  });

  return res.data;
}

export async function logout() {
  const res = await API.post("/logout");
  return res.data;
}

export async function getme() {
  const res = await API.get("/getme");
  return res.data;
}
