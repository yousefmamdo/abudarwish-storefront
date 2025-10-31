import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useMeta } from "../utils/meta";

export default function Home(){
  const { t } = useTranslation();
  useMeta(t("seo.home"), t("home.subtitle"));
  return (
    <section className="bg-gradient-to-b from-amber-50 to-white dark:from-gray-900 dark:to-gray-950">
      <div className="container-p py-16 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-4xl font-extrabold leading-tight">{t("home.title")}</h1>
          <p className="mt-4 text-gray-600 dark:text-gray-300">{t("home.subtitle")}</p>
          <div className="mt-6 flex gap-3">
            <Link to="/catalog" className="btn-primary">{t("home.shop_now")}</Link>
            <Link to="/about" className="btn-ghost">{t("home.learn_more")}</Link>
          </div>
        </div>
        <img className="w-full rounded-xl shadow-soft" src="https://picsum.photos/seed/heroShopx/960/640" alt="Shop preview"/>
      </div>
    </section>
  );
}
