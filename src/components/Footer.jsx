import { useTranslation } from "react-i18next";

export default function Footer(){
  const { t } = useTranslation();
  return (
    <footer className="mt-16 border-t border-gray-200 dark:border-gray-800">
      <div className="container-p py-8 text-sm text-gray-600 dark:text-gray-400 flex flex-col md:flex-row items-center justify-between gap-4">
        <p>© {new Date().getFullYear()} {t("brand")} — {t("footer.line1")}</p>
        <p>{t("footer.line2")}</p>
      </div>
    </footer>
  );
}
