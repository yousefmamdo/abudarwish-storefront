import { useTranslation } from "react-i18next";
import { fmtCurrency } from "../utils/intl";

export default function CartDrawer({ open, onClose, cart }) {
  const { t } = useTranslation();
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} aria-label="Close cart overlay"/>
      <aside className="absolute right-0 top-0 h-full w-full sm:w-[420px] bg-white dark:bg-gray-950 shadow-2xl p-4 overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">{t("cart.title")}</h2>
        {cart.items.length===0 ? <p className="text-gray-600 dark:text-gray-300">{t("cart.empty")}</p> : (
          <ul className="space-y-4">
            {cart.items.map(p=>(
              <li key={p.id} className="flex gap-3 items-center">
                <img src={p.image} alt={p.name} className="w-16 h-16 object-cover rounded"/>
                <div className="flex-1">
                  <p className="font-semibold">{p.name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{fmtCurrency(p.price)} × {p.qty}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <button className="btn-ghost px-2 py-1" onClick={()=>cart.dec(p.id)}>-</button>
                    <button className="btn-ghost px-2 py-1" onClick={()=>cart.inc(p.id)}>+</button>
                    <button className="ml-2 text-red-600 text-sm" onClick={()=>cart.remove(p.id)}>{t("cart.remove")}</button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-6 border-t border-gray-200 dark:border-gray-800 pt-4 flex items-center justify-between">
          <span className="font-bold">{t("cart.total")}</span>
          <span className="font-bold">{fmtCurrency(cart.total)}</span>
        </div>
        <div className="mt-4 flex gap-3">
          <button className="btn-primary w-full">{t("cart.checkout")}</button>
          <button onClick={cart.clear} className="btn-ghost">{t("cart.clear")}</button>
        </div>
      </aside>
    </div>
  );
}
