import Image from "next/image";
import { ShieldCheck, Settings, Users, ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import "./About.css";

const marks = [
  { icon: ShieldCheck, top: "Original", bottom: "Products" },
  { icon: Settings, top: "Professional", bottom: "Service" },
  { icon: Users, top: "Customer", bottom: "Satisfaction" },
];

// 5 collage photos. Swap them for shop photos any time.
const photos = [
  { src: "/images/products/kk-downlight.jpg", alt: "LED downlight" },
  { src: "/images/products/floodlights-array.jpg", alt: "Floodlights" },
  { src: "/images/products/spot-crystal.jpg", alt: "Crystal spotlight" },
  { src: "/images/products/street-light-array.jpg", alt: "Street lights" },
  { src: "/images/products/cat6-utp-305m.jpg", alt: "UTP cable boxes" },
];

export default function About() {
  return (
    <section id="about" className="ab">
      <div className="container">
        <div className="ab-panel">
          <Reveal>
            <div className="ab-text">
              <span className="ab-logo">
                <Image src="/images/logo.png" alt="" width={64} height={64} />
              </span>
              <p className="eyebrow">About us</p>
              <h2 className="ab-title">Luxury Electrical</h2>
              <p className="ab-desc">
                Luxury Electrical is your trusted partner for high-quality
                electrical and lighting solutions. We provide a wide range of
                products including LED lights, panels, street lights,
                electrical accessories, cables, fans and more, all at the best
                prices and with excellent service.
              </p>

              <div className="ab-marks">
                {marks.map(({ icon: Icon, top, bottom }) => (
                  <div key={top} className="ab-mark">
                    <Icon size={26} />
                    <span>
                      {top}
                      <br />
                      {bottom}
                    </span>
                  </div>
                ))}
              </div>

              <a href="#contact" className="ab-btn">
                Learn More <ArrowRight size={17} />
              </a>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="ab-collage">
              {photos.map((ph, i) => (
                <div key={ph.src} className={`ab-ph ab-ph-${i + 1}`}>
                  <Image
                    src={ph.src}
                    alt={ph.alt}
                    fill
                    sizes="(max-width: 900px) 45vw, 260px"
                  />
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
