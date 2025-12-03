import axios from "axios";

const API_URL = "https://67c57911351c081993fa15ba.mockapi.io/safar";

export const fetchProducts = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

export const deleteProduct = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};

export const addProduct = async (product) => {
  const response = await axios.post(API_URL, product);
  return response.data;
};

export const updateProduct = async (updatedProduct) => {
  const response = await axios.put(
    `${API_URL}/${updatedProduct.id}`,
    updatedProduct
  );
  return response.data;
};

export const getProductById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};
