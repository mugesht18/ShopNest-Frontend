import axios from "axios";

const API = "http://localhost:8081";

const getToken = () => {
  return localStorage.getItem("token");
};

export const getAllProducts = async () => {
  return axios.get(
    `${API}/admin/products`,
    {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    }
  );
};

export const addProduct = async (product) => {
  return axios.post(
    `${API}/admin/products`,
    product,
    {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    }
  );
};

export const deleteProduct = async (id) => {
  return axios.delete(
    `${API}/admin/products/${id}`,
    {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    }
  );
};

export const updateProduct = async (id, product) => {

  return axios.put(
    `${API}/admin/products/${id}`,
    product,
    {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    }
  );
};