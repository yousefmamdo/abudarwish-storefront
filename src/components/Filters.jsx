import { CATEGORIES, SORTS } from "../data/seed";
import { useTranslation } from "react-i18next";

export default function Filters({ q, setQ, cat, setCat, sort, setSort, onReset }) {
  const { t } = useTranslation();
  return (
    <div className="card p-4 mb-4">
      <div className="grid md:grid-cols-4 gap-4">
        <input className="input" placeholder={t("catalog.search")} value={q} onChange={(e)=>setQ(e.target.value)} aria-label={t("catalog.search")} />
        <select className="input" value={cat} onChange={(e)=>setCat(e.target.value)}>
          {[t("catalog.all"), ...CATEGORIES.slice(1)].map(c=> <option key={c} value={c}>{c}</option>)}
        </select>
        <select className="input" value={sort} onChange={(e)=>setSort(e.target.value)}>
          {SORTS.map(s=> <option key={s.key} value={s.key}>{t(`catalog.sort.${s.key}`)}</option>)}
        </select>
        <button onClick={onReset} className="btn-ghost">{t("catalog.reset")}</button>
      </div>
    </div>
  );
}
