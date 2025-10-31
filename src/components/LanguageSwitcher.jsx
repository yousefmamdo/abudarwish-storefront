import { useTranslation } from "react-i18next";

export default function LanguageSwitcher(){
  const { i18n, t } = useTranslation();
  const current = i18n.resolvedLanguage || "ar";
  const next = current === "ar" ? "en" : "ar";
  return (
    <button
      className="btn-ghost"
      onClick={() => i18n.changeLanguage(next)}
      aria-label="Switch language"
      title="Switch language"
    >
      {t(`lang.${next}`)}
    </button>
  );
}
