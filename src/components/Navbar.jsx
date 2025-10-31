import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";

export default function Navbar({ onOpenCart, cartCount }) {
  const { user, logout } = useAuth();
  const { t } = useTranslation();
  return (
    <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur border-b border-gray-200 dark:border-gray-800">
      <nav className="container-p h-16 flex items-center justify-between">
        <Link to="/" className="font-extrabold text-xl text-amber-700 tracking-tight">{t("brand")}</Link>
        <ul className="hidden md:flex items-center gap-6">
          <li><NavLink className="hover:text-amber-700" to="/">{t("nav.home")}</NavLink></li>
          <li><NavLink className="hover:text-amber-700" to="/catalog">{t("nav.catalog")}</NavLink></li>
          <li><NavLink className="hover:text-amber-700" to="/about">{t("nav.about")}</NavLink></li>
          <li><NavLink className="hover:text-amber-700" to="/contact">{t("nav.contact")}</NavLink></li>
          {user && <li><NavLink className="hover:text-amber-700" to="/add">{t("nav.add")}</NavLink></li>}
        </ul>
        <div className="flex items-center gap-2">
          <button onClick={onOpenCart} className="relative btn-ghost" aria-label={t("nav.cart")}>
            {t("nav.cart")}
            {cartCount>0 && <span className="absolute -top-2 -right-2 text-xs rounded-full bg-yellow-500 text-white px-2">{cartCount}</span>}
          </button>
          <LanguageSwitcher/>
          <ThemeToggle/>
          {user ? (
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-700 dark:text-gray-300">أهلًا، {user.name?.split(" ")[0] || "User"}</span>
              <button onClick={logout} className="btn-ghost">{t("nav.logout")}</button>
            </div>
          ) : (
            <Link to="/login" className="btn-primary">{t("nav.login")}</Link>
          )}
        </div>
      </nav>
    </header>
  );
}
