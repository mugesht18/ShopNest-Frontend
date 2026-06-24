import api from "./api";

export const loginUser = async (data) => {
  const response = await api.post("/auth/login", data);

  localStorage.setItem("token", response.data.token);
  localStorage.setItem("username", response.data.username);
  localStorage.setItem("role", response.data.role);

  return response.data;
};

export const registerUser = async (data) => {
  const response = await api.post("/auth/register", data);
  return response.data;
};

export const logout = () => {
  localStorage.clear();
};