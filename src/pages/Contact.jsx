import { useTranslation } from "react-i18next";
import { useMeta } from "../utils/meta";

export default function Contact(){
  const { t } = useTranslation();
  useMeta(t("seo.contact"), "Contact ShopX");
  return (
    <div className="container-p py-10">
      <h1 className="text-3xl font-bold">{t("contact.title")}</h1>
      <form className="mt-6 grid gap-4 max-w-xl" onSubmit={(e)=>e.preventDefault()}>
        <input className="input" placeholder={t("contact.name")} aria-label={t("contact.name")} />
        <input className="input" placeholder={t("contact.email")} aria-label={t("contact.email")} />
        <textarea className="input" rows="4" placeholder={t("contact.message")} aria-label={t("contact.message")} />
        <button className="btn-ghost w-fit">{t("contact.send")}</button>
      </form>
    </div>
  );
}
