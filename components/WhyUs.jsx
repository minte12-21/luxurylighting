import Image from "next/image";
import { Gem, Tag, Truck, Headset } from "lucide-react";
import Reveal from "./Reveal";
import "./WhyUs.css";

const items = [
  { icon: Gem, title: "Premium Quality", text: "Only the best brands and genuine products." },
  { icon: Tag, title: "Affordable Price", text: "Great value for your money." },
  { icon: Truck, title: "Fast & Safe Delivery", text: "Across Addis Ababa (Merkato and nearby)." },
  { icon: Headset, title: "After Sales Support", text: "We are always here for you." },
];

export default function WhyUs() {
  return (
    <section id="why" className="wy">
      <div className="container wy-grid">
        <div className="wy-left">
          <Reveal>
            <p className="eyebrow">Why choose us</p>
            <h2 className="wy-title">We Deliver More</h2>
          </Reveal>

          <div className="wy-items">
            {items.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 100}>
                <div className="wy-item">
                  <span className="wy-icon">
                    <Icon size={30} />
                  </span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </Reveal>
            ))}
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