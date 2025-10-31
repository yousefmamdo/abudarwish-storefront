import { useMemo, useState } from "react";
import { useProducts } from "../context/ProductsContext";
import ProductCard from "../components/ProductCard";
import Filters from "../components/Filters";
import SkeletonCard from "../components/SkeletonCard";
import { storage } from "../utils/storage";
import { useTranslation } from "react-i18next";
import { useMeta } from "../utils/meta";

export default function Catalog({ onAdd }){
  const { products, loading } = useProducts();
  const { t } = useTranslation();
  useMeta(t("seo.catalog"));

  const [q, setQ] = useState("");
  const [cat, setCat] = useState(t("catalog.all"));
  const [sort, setSort] = useState("recom");
  const [limit, setLimit] = useState(9);
  const [wishlist, setWishlist] = useState(()=> storage.get(storage.keys.WISHLIST, []));

  const filtered = useMemo(()=>{
    let arr = products.filter(p =>
      p.name.toLowerCase().includes(q.toLowerCase().trim())
      && (cat===t("catalog.all") || p.category===cat)
    );
    switch (sort) {
      case "priceAsc": arr.sort((a,b)=>a.price-b.price); break;
      case "priceDesc": arr.sort((a,b)=>b.price-a.price); break;
      case "nameAsc": arr.sort((a,b)=>a.name.localeCompare(b.name)); break;
      default: break;
    }
    return arr;
  },[q,cat,sort,products,t]);

  const onReset = () => { setQ(""); setCat(t("catalog.all")); setSort("recom"); setLimit(9); };

  const toggleWish = (id) => {
    setWishlist(prev => {
      const has = prev.includes(id);
      const next = has ? prev.filter(x=>x!==id) : [...prev, id];
      storage.set(storage.keys.WISHLIST, next);
      return next;
    });
  };

  return (
    <div className="container-p py-10">
      <h1 className="text-3xl font-bold mb-4">{t("catalog.title")}</h1>
      <Filters q={q} setQ={setQ} cat={cat} setCat={setCat} sort={sort} setSort={setSort} onReset={onReset}/>
      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({length:6}).map((_,i)=><SkeletonCard key={i}/>)}
        </div>
      ) : filtered.length===0 ? <p className="text-gray-600 dark:text-gray-300">{t("catalog.no_results")}</p> : (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.slice(0, limit).map(p =>
              <ProductCard
                key={p.id}
                product={p}
                onAdd={onAdd}
                onToggleWish={toggleWish}
                wished={wishlist.includes(p.id)}
              />
            )}
          </div>
          {filtered.length > limit && (
            <div className="mt-8 text-center">
              <button className="btn-ghost" onClick={()=>setLimit(prev=>prev+9)}>{t("catalog.load_more")}</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
