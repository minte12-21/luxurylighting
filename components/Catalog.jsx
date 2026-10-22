"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, Send, SearchX } from "lucide-react";
import Reveal from "./Reveal";
import { useShop } from "./ShopContext";
import { categories, products } from "../lib/data";
import { SITE } from "../lib/config";
import "./Catalog.css";

const STEP = 8;
const tg = (text) => `https://t.me/${SITE.inbox}?text=${encodeURIComponent(text)}`;

export default function Catalog() {
  const { query, setQuery, category, setCategory, t, cat } = useShop();
  const [shown, setShown] = useState(STEP);
  const q = query.trim().toLowerCase();

  const goToProducts = () =>
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });

  useEffect(() => setShown(STEP), [category, q]);

  useEffect(() => {
    if (!q) return;
    const timer = setTimeout(goToProducts, 450);
    return () => clearTimeout(timer);
  }, [q]);

  const explore = (id) => {
    setQuery("");
    setCategory(id);
    setTimeout(goToProducts, 50);
  };

  const enTitle = (id) => categories.find((c) => c.id === id)?.title || "";
  const catName = (id) => {
    const c = categories.find((c) => c.id === id);
    return c ? cat(c).title : "";
  };

  const list = q
    ? products.filter((x) =>
        `${x.name} ${enTitle(x.category)} ${catName(x.category)}`.toLowerCase().includes(q)
      )
    : category === "all"
    ? products
    : products.filter((x) => x.category === category);

  const activeCat = categories.find((c) => c.id === category);
  const visible = list.slice(0, shown);

  return (
    <>
      {/* ---------- TOP CATEGORIES ---------- */}
      <section id="categories" className="ct">
        <div className="container">
          <Reveal>
            <div className="ct-head">
              <div>
                <p className="eyebrow">{t("ct_eyebrow")}</p>
                <h2 className="ct-title">{t("ct_title")}</h2>
              </div>
              <a
                href="#products"
                className="ct-all"
                onClick={() => {
                  setQuery("");
                  setCategory("all");
                }}
              >
                {t("ct_all")} <ArrowRight size={16} />
              </a>
            </div>
          </Reveal>

          <div className="ct-grid">
            {categories.map((c, i) => (
              <Reveal key={c.id} delay={i * 70}>
                <button className="ct-card" onClick={() => explore(c.id)}>
                  <span className="ct-img">
                    <Image
                      src={c.image}
                      alt={cat(c).title}
                      fill
                      sizes="(max-width: 1100px) 33vw, 190px"
                    />
                  </span>
                  <span className="ct-row">
                    <span className="ct-text">
                      <b>{cat(c).title}</b>
                      <small>{cat(c).sub}</small>
                    </span>
                    <span className="ct-go">
                      <ArrowRight size={16} />
                    </span>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PRODUCTS ---------- */}
      <section id="products" className="pr">
        <div className="container">
          <Reveal>
            <div className="pr-head">
              <p className="eyebrow">{t("pr_eyebrow")}</p>
              <h2 className="pr-title">
                {q ? (
                  <>
                    {t("pr_results")} <span className="text-green">“{query.trim()}”</span>
                  </>
                ) : (
                  <>
                    {t("pr_title_a")} <span className="text-green">{t("pr_title_b")}</span>
                  </>
                )}
              </h2>
              <p className="pr-sub">{t("pr_sub")}</p>
            </div>
          </Reveal>

          <div className="pr-filters">
            {[{ id: "all" }, ...categories].map((c) => (
              <button
                key={c.id}
                onClick={() => {
                  setQuery("");
                  setCategory(c.id);
                }}
                className={`pr-filter ${!q && category === c.id ? "pr-filter-on" : ""}`}
              >
                {c.id === "all" ? t("pr_all") : cat(c).title}
              </button>
            ))}
          </div>

          {list.length === 0 ? (
            <div className="pr-empty">
              <span className="pr-empty-icon">
                <SearchX size={30} />
              </span>
              <h3>
                {q
                  ? `${t("pr_nomatch")} “${query.trim()}”`
                  : `${activeCat ? cat(activeCat).title : ""} ${t("pr_soon")}`}
              </h3>
              <p>{t("pr_tell")}</p>
              <a
                href={tg(
                  q
                    ? `Hello, do you have ${query.trim()}?`
                    : `Hello, I'm looking for ${activeCat?.title}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="pr-empty-btn"
              >
                <Send size={17} /> {t("pr_asktg")}
              </a>
            </div>
          ) : (
            <div key={`${category}-${q}`} className="pr-grid">
              {visible.map((item, i) => (
                <Reveal key={`${item.name}-${i}`} delay={(i % 4) * 90}>
                  <article className="pr-card">
                    <div className="pr-img">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 290px"
                      />
                    </div>
                    <div className="pr-body">
                      <span className="pr-tag">{catName(item.category)}</span>
                      <h3>{item.name}</h3>
                      <a
                        href={tg(`Hello, what is the price of ${item.name}?`)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Send size={15} /> {t("pr_ask")}
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}

          {list.length > shown && (
            <div className="pr-loadwrap">
              <button className="pr-load" onClick={() => setShown((s) => s + STEP)}>
                {t("pr_load")} ({list.length - shown})
              </button>
            </div>
          )}

          <div className="pr-more">
            <a
              href={`https://t.me/${SITE.telegram}`}
              target="_blank"
              rel="noopener noreferrer"
              className="pr-more-btn"
            >
              {t("pr_more_tg")} <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}