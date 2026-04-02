const BASE_URL = "http://127.0.0.1:8000/api";

export const getMenuItems = async () => {
  const res = await fetch(`${BASE_URL}/menu-items/`);
  return await res.json();
};

export const getCategories = async () => {
  const res = await fetch(`${BASE_URL}/menu-items/category/`);
  return await res.json();
};

export const addToCart = async (menuitemId, quantity = 1) => {
  const res = await fetch(`${BASE_URL}/cart/menu-items/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ menuitem: menuitemId, quantity }),
  });
  return await res.json();
};