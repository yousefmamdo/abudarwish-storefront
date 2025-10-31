import { useTranslation } from "react-i18next";
import { useMeta } from "../utils/meta";

export default function About(){
  const { t } = useTranslation();
  // لو حدث خطأ من useMeta، بإمكانك مؤقتًا تعليق السطر التالي
  useMeta(t("seo.about"), "About ShopX demo");

  return (
    <div className="container-p py-10">
      <h1 className="text-3xl font-bold">{t("nav.about")}</h1>
      <p className="mt-4 text-gray-700 dark:text-gray-300">
        ShopX مشروع Front-End تعليمي/عملي لعرض متجر بواجهة حديثة، مع تسجيل دخول وسلة وإدارة منتجات محلياً.
      </p>
    </div>
  );
}
