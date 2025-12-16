import { getToken } from "../utils/auth";

const API = import.meta.env.VITE_API_URL;

const headers = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${getToken()}`,
});

export const getMyProducts = async () => {
  const res = await fetch(`${API}/products/admin/mine`, {
    headers: headers(),
  });
  return res.json();
};

export const addProduct = async (data) => {
  const res = await fetch(`${API}/products`, {
    method: "POST",
    headers: headers(),
    body: JSON.stringify(data),
  });
  return res.json();
};

export const updateProduct = async (id, data) => {
  const res = await fetch(`${API}/products/${id}`, {
    method: "PUT",
    headers: headers(),
    body: JSON.stringify(data),
  });
  return res.json();
};

export const deleteProduct = async (id) => {
  const res = await fetch(`${API}/products/${id}`, {
    method: "DELETE",
    headers: headers(),
  });
  return res.json();
};
