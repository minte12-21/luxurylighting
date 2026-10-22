import Image from "next/image";
import { ShieldCheck, Truck, Handshake, ArrowRight } from "lucide-react";
import "./Hero.css";

const badges = [
  { icon: ShieldCheck, top: "High Quality", bottom: "Products" },
  { icon: Truck, top: "Fast Delivery", bottom: "(Addis Ababa)" },
  { icon: Handshake, top: "Trusted &", bottom: "Reliable" },
];

export default function Hero() {
  return (
    <section id="home" className="hr">
      <div className="hr-bg">
        <Image
          src="/images/hero.png"
          alt="Luxury Electrical lighting products"
          fill
          priority
          sizes="100vw"
          className="hr-img"
        />
        <div className="hr-overlay" />
        <div className="hr-fade" />
      </div>

      <div className="container hr-inner">
        <div className="hr-content">
          <p className="eyebrow hr-tag">Lighting your world</p>

          <h1 className="hr-title">
            <span>LUXURY</span>
            <span className="text-green">ELECTRICAL</span>
          </h1>

          <p className="hr-desc">
            High quality electrical and lighting products for your home, office
            and business. Modern design, reliable brands, and affordable
            prices.
          </p>

          <div className="hr-badges">
            {badges.map(({ icon: Icon, top, bottom }) => (
              <div key={top} className="hr-badge">
                <span className="hr-badge-icon">
                  <Icon size={22} />
                </span>
                <span>
                  {top}
                  <br />
                  {bottom}
                </span>
              </div>
            ))}
          </div>

          <a href="#categories" className="hr-btn">
            Shop Now
            <span>
              <ArrowRight size={18} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
