import { Link } from "react-router-dom";
import { fmtCurrency } from "../utils/intl";

export default function ProductCard({ product, onAdd, onToggleWish, wished }) {
  return (
    <div className="card overflow-hidden">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.name} className="w-full h-48 object-cover"/>
      </Link>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link to={`/product/${product.id}`} className="font-semibold hover:underline">{product.name}</Link>
            <p className="text-sm text-gray-500 mt-1">{product.category}</p>
          </div>
          <button
            aria-label={wished ? "Unfavorite" : "Favorite"}
            title={wished ? "Unfavorite" : "Favorite"}
            className={`text-xl ${wished ? "text-yellow-500" : "text-gray-400 hover:text-yellow-500"}`}
            onClick={() => onToggleWish(product.id)}
          >♥</button>
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="font-bold">{fmtCurrency(product.price)}</span>
          <button onClick={()=>onAdd(product)} className="btn-ghost">أضف للسلة</button>
        </div>
      </div>
    </div>
  );
}
