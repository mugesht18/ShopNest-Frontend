import axios from "axios";

const API = "http://localhost:8081";

export const createOrder = async () => {

  const token = localStorage.getItem("token");

  return axios.post(
    `${API}/customer/payment/create-order`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );
};

export const verifyPayment = async (data) => {

  const token = localStorage.getItem("token");

  return axios.post(
    `${API}/customer/payment/verify`,
    data,
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );
};