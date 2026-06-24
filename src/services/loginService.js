import axios from "axios";

const API = "http://localhost:8081";

export const loginUser = async (username, password) => {

  return axios.post(
    `${API}/auth/login`,
    {
      username,
      password
    }
  );
};