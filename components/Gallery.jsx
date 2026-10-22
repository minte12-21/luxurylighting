"use client";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { useShop } from "./ShopContext";
import { products } from "../lib/data";
import "./Gallery.css";

// 9 photos picked from your products (every 3rd one)
const shots = products.filter((_, i) => i % 3 === 0).slice(0, 9);

export default function Gallery() {
  const { setQuery, setCategory } = useShop();

  const toCatalog = () =>
    setTimeout(
      () => document.getElementById("products")?.scrollIntoView({ behavior: "smooth" }),
      50
    );

  // clicking a photo opens that product in the catalog
  const open = (name) => {
    setCategory("all");
    setQuery(name);
    toCatalog();
  };

  const openAll = () => {
    setCategory("all");
    setQuery("");
    toCatalog();
  };

  return (
    <section id="gallery" className="gl">
      <div className="container">
        <Reveal>
          <div className="gl-head">
            <div>
              <p className="eyebrow">Gallery</p>
              <h2 className="gl-title">
                Our <span className="text-green">Gallery</span>
              </h2>
            </div>
            <button className="gl-all" onClick={openAll}>
              View Catalog <ArrowRight size={16} />
            </button>
          </div>
        </Reveal>

        <div className="gl-grid">
          {shots.map((s, i) => (
            <Reveal key={s.name} delay={(i % 4) * 80} className={i === 0 ? "gl-big" : ""}>
              <button className="gl-item" onClick={() => open(s.name)}>
                <Image
                  src={s.image}
                  alt={s.name}
                  fill
                  sizes="(max-width: 640px) 50vw, 300px"
                />
                <span className="gl-over">
                  <b>{s.name}</b>
                  <small>
                    View in catalog <ArrowUpRight size={14} />
                  </small>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}