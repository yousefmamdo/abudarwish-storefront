import { createContext, useContext, useEffect, useState } from "react";
import { storage } from "../utils/storage";
import { SEED_PRODUCTS } from "../data/seed";

const ProductsCtx = createContext(null);

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      const saved = storage.get(storage.keys.PRODUCTS, null);
      if (saved?.length) setProducts(saved);
      else { setProducts(SEED_PRODUCTS); storage.set(storage.keys.PRODUCTS, SEED_PRODUCTS); }
      setLoading(false);
    }, 400);
  }, []);

  useEffect(() => { storage.set(storage.keys.PRODUCTS, products); }, [products]);

  const addProduct = (p) => {
    const id = products.length ? Math.max(...products.map(x=>x.id))+1 : 1;
    setProducts(prev => [...prev, { ...p, id }]);
  };

  return (
    <ProductsCtx.Provider value={{ products, loading, addProduct }}>
      {children}
    </ProductsCtx.Provider>
  );
}
export const useProducts = () => useContext(ProductsCtx);
