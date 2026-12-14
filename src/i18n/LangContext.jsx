import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import HU from "./hu";

const LangContext = createContext({ lang: "hu", setLang: () => {}, t: (s) => s });
const KEY = "lv-lang";

function initialLang() {
  const q = typeof location !== "undefined" && location.search.match(/[?&]lang=(hu|en)/);
  if (q) return q[1];
  try {
    const s = localStorage.getItem(KEY);
    if (s === "hu" || s === "en") return s;
  } catch (e) {}
  return "hu"; // the site opens in Hungarian, like the original
}

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(initialLang);
  const setLang = useCallback((l) => {
    setLangState(l);
    try { localStorage.setItem(KEY, l); } catch (e) {}
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  // English is the source text; Hungarian comes from hu.js
  const t = useCallback((s) => (lang === "hu" && HU[s] ? HU[s] : s), [lang]);
  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
