export const fmtCurrency = (value, locale = document.documentElement.lang || "ar", currency = "JOD") =>
  new Intl.NumberFormat(locale, { style: "currency", currency, maximumFractionDigits: 2 }).format(value || 0);
