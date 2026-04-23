const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

// GET all products from MongoDB
export const getProducts = async () => {
  const res = await fetch(`${BASE_URL}/api/products`);
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to fetch products');
  return json.data; // ✅ returns array
};

// GET single product by ID
export const getProductById = async (id) => {
  const res = await fetch(`${BASE_URL}/api/products/${id}`);
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Product not found');
  return json.data; // ✅ returns single product object
};

// POST new product with image (FormData)
export const addProduct = async (formData) => {
  const res = await fetch(`${BASE_URL}/api/products`, {
    method: 'POST',
    body: formData, // ✅ NO Content-Type header — browser sets it automatically
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to add product');
  return json.data; // ✅ returns created product
};

// DELETE product by ID
export const deleteProduct = async (id) => {
  const res = await fetch(`${BASE_URL}/api/products/${id}`, {
    method: 'DELETE',
  });
  const json = await res.json();
  if (!res.ok) throw new Error(json.message || 'Failed to delete product');
  return json;
};