import { useEffect, useState } from "react";
import { storage } from "../utils/storage";

export default function useCart() {
  const KEY = storage.keys.CART;
  const [items, setItems] = useState([]);

  useEffect(() => { setItems(storage.get(KEY, [])); }, []);
  useEffect(() => { storage.set(KEY, items); }, [items]);

  const add = (product) => {
    setItems(prev => {
      const f = prev.find(p => p.id === product.id);
      if (f) return prev.map(p => p.id === product.id ? { ...p, qty: p.qty+1 } : p);
      return [...prev, { ...product, qty:1 }];
    });
  };
  const remove = (id) => setItems(prev => prev.filter(p=>p.id!==id));
  const inc = (id) => setItems(prev => prev.map(p=>p.id===id?{...p,qty:p.qty+1}:p));
  const dec = (id) => setItems(prev => prev.map(p=>p.id===id?{...p,qty:Math.max(1,p.qty-1)}:p));
  const clear = () => setItems([]);
  const total = items.reduce((s,p)=>s+p.price*p.qty,0);

  return { items, add, remove, inc, dec, clear, total };
}
