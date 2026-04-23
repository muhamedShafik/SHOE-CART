const BASE_URL = import.meta.env.VITE_API_URL || 'http://192.168.1.30:5000';

export const getProducts = async () => {
  const res = await fetch(`${BASE_URL}/api/products`);
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch');
  return json.data; // ✅ returns array
};

export const getProductById = async (id) => {
  const res = await fetch(`${BASE_URL}/api/products/${id}`);
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Not found');
  return json.data; // ✅ returns single product
};

export const addProduct = async (formData) => {
  const res = await fetch(`${BASE_URL}/api/products`, {
    method: 'POST',
    body: formData, // ✅ NO Content-Type header for FormData
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to add');
  return json.data; // ✅ returns created product
};

export const deleteProduct = async (id) => {
  const res = await fetch(`${BASE_URL}/api/products/${id}`, {
    method: 'DELETE',
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to delete');
  return json;
};