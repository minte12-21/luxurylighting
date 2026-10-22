"use client";
import { createContext, useContext, useState } from "react";

// Shares the search text + selected category between Navbar and Catalog.
const Ctx = createContext(null);

export function ShopProvider({ children }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  return (
    <Ctx.Provider value={{ query, setQuery, category, setCategory }}>
      {children}
    </Ctx.Provider>
  );
}

export const useShop = () => useContext(Ctx);
