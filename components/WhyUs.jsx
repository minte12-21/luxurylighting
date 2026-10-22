"use client";
import Image from "next/image";
import { Gem, Tag, Truck, Headset } from "lucide-react";
import Reveal from "./Reveal";
import { useShop } from "./ShopContext";
import "./WhyUs.css";

const icons = [Gem, Tag, Truck, Headset];

export default function WhyUs() {
  const { t } = useShop();

  return (
    <section id="why" className="wy">
      <div className="container wy-grid">
        <div className="wy-left">
          <Reveal>
            <p className="eyebrow">{t("wy_eyebrow")}</p>
            <h2 className="wy-title">{t("wy_title")}</h2>
          </Reveal>

          <div className="wy-items">
            {t("wy_items").map(([title, text], i) => {
              const Icon = icons[i];
              return (
                <Reveal key={i} delay={i * 100}>
                  <div className="wy-item">
                    <span className="wy-icon">
                      <Icon size={30} />
                    </span>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal delay={150} className="wy-photo-wrap">
          <div className="wy-photo">
            <Image
              src="/images/why.jpg"
              alt="Lighting makes a difference"
              fill
              sizes="(max-width: 1100px) 100vw, 420px"
            />
            <div className="wy-photo-fade" />
            <p className="wy-script">
              Lighting
              <small>Makes a Difference</small>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}