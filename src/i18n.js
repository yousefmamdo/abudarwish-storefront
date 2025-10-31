// src/i18n.js
import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import ar from "./locales/ar.json";
import en from "./locales/en.json";

const KEY = "shopx.lang";
const saved = typeof localStorage !== "undefined" ? localStorage.getItem(KEY) : null;

i18n.use(initReactI18next).init({
  resources: { ar: { translation: ar }, en: { translation: en } },
  lng: saved || "ar",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

i18n.on("languageChanged", (lng) => {
  try { localStorage.setItem(KEY, lng); } catch {}
});

export default i18n;
