const K = {
  USERS: "shopx.users",
  SESSION: "shopx.session",
  PRODUCTS: "shopx.products",
  CART: "shopx.cart",
  WISHLIST: "shopx.wishlist",
  THEME: "shopx.theme"
};

export const storage = {
  get(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
    catch { return fallback; }
  },
  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },
  keys: K
};
