"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { Search, Phone, Menu, X } from "lucide-react";
import { SITE, formatPhone } from "../lib/config";
import { useShop } from "./ShopContext";
import "./Navbar.css";

const links = [
  { href: "#home", label: "Home", ids: ["home"] },
  { href: "#categories", label: "Products", ids: ["categories", "products"] },
  { href: "#about", label: "About Us", ids: ["about"] },
  { href: "#gallery", label: "Gallery", ids: ["gallery"] },
  { href: "#contact", label: "Contact", ids: ["contact"] },
];

export default function Navbar() {
  const { query, setQuery } = useShop();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      let current = "home";
      links.forEach((l) =>
        l.ids.forEach((id) => {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= 140) current = l.ids[0];
        })
      );
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nv ${scrolled ? "nv-scrolled" : ""}`}>
      <div className="nv-bar">
        <a href="#home" className="nv-logo" aria-label="Luxury Electrical home">
          <Image src="/images/logo.png" alt="" width={46} height={46} priority />
          <span className="nv-brand">
            <b>LUXURY</b>
            <i>LIGHTING</i>
          </span>
        </a>

        <nav className="nv-links" aria-label="Main">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={active === l.ids[0] ? "nv-active" : ""}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="nv-right">
          <label className="nv-search">
            <Search size={17} />
            <input
              type="search"
              placeholder="Search products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search products"
            />
          </label>

          <div className="nv-phones">
            <a href={`tel:${SITE.phones[0]}`}>{formatPhone(SITE.phones[0])}</a>
            <a href={`tel:${SITE.phones[1]}`}>{formatPhone(SITE.phones[1])}</a>
          </div>

          <a href={`tel:${SITE.phones[0]}`} className="nv-call">
            <Phone size={17} />
            <span>Call Now</span>
          </a>

          <button
            className="nv-burger"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="nv-mobile">
          <label className="nv-search nv-search-m">
            <Search size={17} />
            <input
              type="search"
              placeholder="Search products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search products"
            />
          </label>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <div className="nv-mobile-phones">
            {SITE.phones.map((p) => (
              <a key={p} href={`tel:${p}`}>
                <Phone size={16} /> {formatPhone(p)}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}