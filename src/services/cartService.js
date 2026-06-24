import axios from "axios";

const API = "http://localhost:8081";

const getToken = () => {
  return localStorage.getItem("token");
};

export const addToCart = async (productId) => {

  return axios.post(
    `${API}/customer/cart`,
    {
      productId,
      quantity: 1
    },
    {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    }
  );
};

export const getCart = async () => {

  return axios.get(
    `${API}/customer/cart`,
    {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    }
  );
};

export const removeCartItem = async (cartItemId) => {

  return axios.delete(
    `${API}/customer/cart/${cartItemId}`,
    {
      headers: {
        Authorization: `Bearer ${getToken()}`
      }
    }
  );
};