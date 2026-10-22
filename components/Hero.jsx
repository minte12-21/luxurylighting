"use client";
import Image from "next/image";
import { ShieldCheck, Truck, Handshake, ArrowRight } from "lucide-react";
import { useShop } from "./ShopContext";
import "./Hero.css";

const icons = [ShieldCheck, Truck, Handshake];

export default function Hero() {
  const { t } = useShop();

  return (
    <section id="home" className="hr">
      <div className="hr-bg">
        {/* DESKTOP IMAGE */}
        <Image
          src="/images/hero.webp"
          alt="Luxury Electrical"
          fill
          priority
          sizes="100vw"
          className="hr-img desktop-img"
        />
        
        {/* MOBILE IMAGE */}
        <Image
          src="/images/hero-mobile.webp"
          alt="Luxury Electrical"
          fill
          priority
          sizes="100vw"
          className="hr-img mobile-img"
        />
        
        <div className="hr-overlay" />
      </div>
      
      <span className="hr-swoosh" />

      <div className="container hr-inner">
        <div className="hr-content">
          <p className="eyebrow hr-tag">{t("hero_tag")}</p>

          <h1 className="hr-title">
            <span>LUXURY</span>
            <span className="text-green">ELECTRICAL</span>
          </h1>

          <p className="hr-desc">{t("hero_desc")}</p>

          <div className="hr-badges">
            {t("hero_badges").map(([top, bottom], i) => {
              const Icon = icons[i];
              return (
                <div key={i} className="hr-badge">
                  <span className="hr-badge-icon">
                    <Icon size={22} />
                  </span>
                  <span>
                    {top}
                    <br />
                    {bottom}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="hr-cta">
          <a href="#categories" className="hr-btn">
            {t("hero_shop")}
            <span>
              <ArrowRight size={18} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}