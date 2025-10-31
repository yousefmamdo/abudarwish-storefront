import { useParams, Link } from "react-router-dom";
import { useProducts } from "../context/ProductsContext";
import { fmtCurrency } from "../utils/intl";
import { useTranslation } from "react-i18next";
import { useMemo } from "react";
import { useMeta } from "../utils/meta";

export default function Product({ onAdd }){
  const { id } = useParams();
  const pid = Number(id);
  const { products } = useProducts();
  const p = products.find(x => x.id === pid);
  const { t } = useTranslation();

  useMeta(p ? `${p.name} — ShopX` : "ShopX");

  const similar = useMemo(()=>{
    if (!p) return [];
    return products.filter(x => x.category === p.category && x.id !== p.id).slice(0, 3);
  }, [p, products]);

  if (!p) return (
    <div className="container-p py-10">
      <p>Not found.</p>
      <Link to="/catalog" className="btn-ghost mt-4 inline-block">← {t("nav.catalog")}</Link>
    </div>
  );

  return (
    <div className="container-p py-10">
      <div className="grid md:grid-cols-2 gap-8">
        <img src={p.image} alt={p.name} className="w-full rounded-xl shadow-soft object-cover max-h-[520px]" />
        <div>
          <h1 className="text-3xl font-bold">{p.name}</h1>
          <p className="text-gray-600 dark:text-gray-300 mt-1">{t("product.category")}: {p.category}</p>
          <div className="text-2xl font-extrabold mt-4">{fmtCurrency(p.price)}</div>
          <div className="mt-6 flex gap-3">
            <button className="btn-primary" onClick={()=>onAdd(p)}>{t("product.add_to_cart")}</button>
            <Link to="/catalog" className="btn-ghost">{t("nav.catalog")}</Link>
          </div>
          {p.tags?.length>0 && (
            <div className="mt-6">
              <div className="text-sm text-gray-500 dark:text-gray-400">{t("product.tags")}</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {p.tags.map((tg,i)=>(<span key={i} className="px-2 py-1 text-xs rounded-full bg-amber-100 dark:bg-amber-800/40">{tg}</span>))}
              </div>
            </div>
          )}
        </div>
      </div>

      {similar.length>0 && (
        <div className="mt-12">
          <h2 className="text-xl font-bold mb-4">{t("product.similar")}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {similar.map(s => (
              <Link key={s.id} to={`/product/${s.id}`} className="card overflow-hidden">
                <img src={s.image} alt={s.name} className="w-full h-40 object-cover"/>
                <div className="p-4">
                  <div className="font-semibold">{s.name}</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">{s.category}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
