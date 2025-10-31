import { useEffect, useState } from "react";
import { storage } from "../utils/storage";
import { useTranslation } from "react-i18next";

export default function ThemeToggle(){
  const [theme, setTheme] = useState(storage.get(storage.keys.THEME, "light"));
  const { t } = useTranslation();
  useEffect(() => {
    const html = document.documentElement;
    if (theme === "dark") html.classList.add("dark");
    else html.classList.remove("dark");
    storage.set(storage.keys.THEME, theme);
  }, [theme]);
  return (
    <button className="btn-ghost" onClick={()=>setTheme(theme==="dark"?"light":"dark")}>
      {theme==="dark" ? t("theme.light") : t("theme.dark")}
    </button>
  );
}
