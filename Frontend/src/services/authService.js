import axiosClient from "../api/axiosClient";

export function loginUser(payload) {
  return axiosClient.post("/auth/login", payload).then((res) => res.data);
}

export function registerUser(payload) {
  return axiosClient.post("/auth/register", payload).then((res) => res.data);
}
