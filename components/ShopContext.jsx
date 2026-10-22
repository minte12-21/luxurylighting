"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { dict } from "../lib/i18n";

const Ctx = createContext(null);

export function ShopProvider({ children }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [lang, setLangState] = useState("en");

  useEffect(() => {
    try {
      const s = localStorage.getItem("lang");
      if (s === "am" || s === "en") setLangState(s);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "am" ? "am" : "en";
  }, [lang]);

  const setLang = (l) => {
    setLangState(l);
    try { localStorage.setItem("lang", l); } catch {}
  };

  const t = (k) => dict[lang][k] ?? dict.en[k] ?? k;
  const cat = (c) => dict[lang].cats?.[c.id] ?? { title: c.title, sub: c.sub };

  return (
    <Ctx.Provider value={{ query, setQuery, category, setCategory, lang, setLang, t, cat }}>
      {children}
    </Ctx.Provider>
  );
}

export const useShop = () => useContext(Ctx);