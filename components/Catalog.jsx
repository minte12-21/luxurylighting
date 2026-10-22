"use client";
import { useEffect } from "react";
import Image from "next/image";
import { ArrowRight, Send, SearchX } from "lucide-react";
import Reveal from "./Reveal";
import { useShop } from "./ShopContext";
import { categories, products } from "../lib/data";
import { SITE } from "../lib/config";
import "./Catalog.css";

const tg = (text) =>
  `https://t.me/${SITE.inbox}?text=${encodeURIComponent(text)}`;

export default function Catalog() {
  const { query, setQuery, category, setCategory } = useShop();
  const q = query.trim().toLowerCase();

  const goToProducts = () =>
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });

  // when someone types in the navbar search, jump to the results
  useEffect(() => {
    if (!q) return;
    const t = setTimeout(goToProducts, 450);
    return () => clearTimeout(t);
  }, [q]);

  const explore = (id) => {
    setQuery("");
    setCategory(id);
    setTimeout(goToProducts, 50);
  };

  const catName = (id) => categories.find((c) => c.id === id)?.title;

  const list = q
    ? products.filter((x) =>
        `${x.name} ${catName(x.category)}`.toLowerCase().includes(q)
      )
    : category === "all"
    ? products
    : products.filter((x) => x.category === category);

  const activeCat = categories.find((c) => c.id === category);

  return (
    <>
      {/* ---------- TOP CATEGORIES ---------- */}
      <section id="categories" className="ct">
        <div className="container">
          <Reveal>
            <div className="ct-head">
              <div>
                <p className="eyebrow">Our products</p>
                <h2 className="ct-title">Top Categories</h2>
              </div>
              <a
                href="#products"
                className="ct-all"
                onClick={() => {
                  setQuery("");
                  setCategory("all");
                }}
              >
                View All Products <ArrowRight size={16} />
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
                      alt={c.title}
                      fill
                      sizes="(max-width: 700px) 33vw, (max-width: 1100px) 33vw, 190px"
                    />
                  </span>
                  <span className="ct-row">
                    <span className="ct-text">
                      <b>{c.title}</b>
                      <small>{c.sub}</small>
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
              <p className="eyebrow">Catalog</p>
              <h2 className="pr-title">
                {q ? (
                  <>
                    Results for <span className="text-green">“{query.trim()}”</span>
                  </>
                ) : (
                  <>
                    Our <span className="text-green">Products</span>
                  </>
                )}
              </h2>
              <p className="pr-sub">
                Prices change often, so tap a product to ask for today&apos;s
                price on Telegram.
              </p>
            </div>
          </Reveal>

          <div className="pr-filters">
            {[{ id: "all", title: "All" }, ...categories].map((c) => (
              <button
                key={c.id}
                onClick={() => {
                  setQuery("");
                  setCategory(c.id);
                }}
                className={`pr-filter ${
                  !q && category === c.id ? "pr-filter-on" : ""
                }`}
              >
                {c.title}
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
                  ? `No products match “${query.trim()}”`
                  : `${activeCat?.title} is coming soon`}
              </h3>
              <p>Tell us what you need and we&apos;ll reply on Telegram.</p>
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
                <Send size={17} /> Ask on Telegram
              </a>
            </div>
          ) : (
            <div key={`${category}-${q}`} className="pr-grid">
              {list.map((item, i) => (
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
                        <Send size={15} /> Ask price
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}

          <div className="pr-more">
            <a
              href={`https://t.me/${SITE.telegram}`}
              target="_blank"
              rel="noopener noreferrer"
              className="pr-more-btn"
            >
              View all on Telegram <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
