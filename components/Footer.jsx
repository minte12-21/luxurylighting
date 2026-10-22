import Image from "next/image";
import { Phone, Send, MapPin, Clock, ArrowUp } from "lucide-react";
import { SITE, formatPhone } from "../lib/config";
import { categories } from "../lib/data";
import "./Footer.css";

const quick = [
  { href: "#home", label: "Home" },
  { href: "#categories", label: "Categories" },
  { href: "#products", label: "Products" },
  { href: "#about", label: "About Us" },
  { href: "#gallery", label: "Gallery" },
  { href: "#why", label: "Why Us" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="ft">
      <div className="container">
        <div className="ft-grid">
          <div className="ft-brand">
            <a href="#home" className="ft-logo">
              <Image src="/images/logo.png" alt="" width={52} height={52} />
              <span>
                <b>LUXURY</b>
                <i>LIGHTING</i>
              </span>
            </a>
            <p>
              Premium electrical solutions for homes, offices, and large-scale
              projects. Quality you can trust.
            </p>
            <div className="ft-socials">
              <a
                href={`https://t.me/${SITE.telegram}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Telegram"
              >
                <Send size={19} />
              </a>
              <a
                href={SITE.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="19"
                  height="19"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>
            </div>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul>
              {quick.map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Categories</h4>
            <ul>
              {categories.map((c) => (
                <li key={c.id}>
                  <a href="#categories">{c.title}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Contact Us</h4>
            <ul className="ft-contact">
              {SITE.phones.slice(0, 2).map((p) => (
                <li key={p}>
                  <Phone size={16} />
                  <a href={`tel:${p}`}>{formatPhone(p)}</a>
                </li>
              ))}
              <li>
                <Send size={16} />
                <a
                  href={`https://t.me/${SITE.inbox}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @{SITE.inbox}
                </a>
              </li>
              <li>
                <MapPin size={16} />
                <span>
                  {SITE.area}, {SITE.address}
                </span>
              </li>
              <li>
                <Clock size={16} />
                <span>{SITE.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="ft-bottom">
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p className="ft-credit">
            Developed by{" "}
            <a
              href="https://www.rise-tech-solutions.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Rise Tech Solutions
            </a>
          </p>
          <a href="#home" className="ft-top" aria-label="Back to top">
            <ArrowUp size={20} />
          </a>
        </div>
      </div>
    </footer>
  );
}
