"use client";
import Image from "next/image";
import { ShieldCheck, Settings, Users, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import { useShop } from "./ShopContext";
import "./About.css";

const icons = [ShieldCheck, Settings, Users];

const photos = [
  { src: "/images/products/kk-downlight.jpg", alt: "LED downlight" },
  { src: "/images/products/floodlights-array.jpg", alt: "Floodlights" },
  { src: "/images/products/spot-crystal.jpg", alt: "Crystal spotlight" },
  { src: "/images/products/street-light-array.jpg", alt: "Street lights" },
  { src: "/images/products/cat6-utp-305m.jpg", alt: "UTP cable boxes" },
];

export default function About() {
  const { t } = useShop();

  return (
    <section id="about" className="ab">
      <div className="container">
        <div className="ab-panel">
          <Reveal>
            <div className="ab-text">
              <span className="ab-logo">
                <Image src="/images/logo.png" alt="" width={64} height={64} />
              </span>
              <p className="eyebrow">{t("ab_eyebrow")}</p>
              <h2 className="ab-title">Luxury Electrical</h2>
              <p className="ab-desc">{t("ab_desc")}</p>

              <div className="ab-marks">
                {t("ab_marks").map(([top, bottom], i) => {
                  const Icon = icons[i];
                  return (
                    <div key={i} className="ab-mark">
                      <Icon size={26} />
                      <span>
                        {top}
                        <br />
                        {bottom}
                      </span>
                    </div>
                  );
                })}
              </div>

              <a href="#contact" className="ab-btn">
                {t("ab_btn")} <ArrowRight size={17} />
              </a>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="ab-collage">
              {photos.map((ph, i) => (
                <div key={ph.src} className={`ab-ph ab-ph-${i + 1}`}>
                  <Image src={ph.src} alt={ph.alt} fill sizes="(max-width: 900px) 45vw, 260px" />
                </div>
              ))}
              <p className="ab-script">
                Quality Products
                <br />
                Brighter Future
                <span />
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}