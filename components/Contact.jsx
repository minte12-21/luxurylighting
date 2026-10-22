"use client";
import { Phone, Send, MapPin, Clock, Link2 } from "lucide-react";
import Reveal from "./Reveal";
import { useShop } from "./ShopContext";
import { SITE } from "../lib/config";
import "./Contact.css";

const local = (p) => "0" + p.replace("+251", "");

export default function Contact() {
  const { t, lang } = useShop();
  const am = lang === "am";
  const city = am ? t("cn_city") : SITE.address.split(",")[0];
  const area = am ? t("cn_area") : SITE.area;
  const hours = am ? t("cn_hours") : SITE.hours;

  return (
    <section id="contact" className="cn">
      <div className="container">
        <Reveal>
          <div className="cn-band">
            <div className="cn-call">
              <div className="cn-title">
                <span className="cn-icon">
                  <Phone size={20} />
                </span>
                <h3>{t("cn_call")}</h3>
              </div>
              <div className="cn-phones">
                {SITE.phones.map((p) => (
                  <a key={p} href={`tel:${p}`}>
                    {local(p)}
                  </a>
                ))}
              </div>
            </div>

            <div className="cn-tg">
              <div className="cn-title">
                <span className="cn-icon cn-icon-tg">
                  <Send size={20} />
                </span>
                <div>
                  <small>{t("cn_inbox")}</small>
                  <h3 className="cn-blue">@{SITE.inbox}</h3>
                </div>
              </div>
              <div className="cn-join">
                <a
                  href={`https://t.me/${SITE.telegram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cn-join-btn"
                >
                  <Send size={15} /> {t("cn_join")} <Link2 size={15} />
                </a>
                <span className="cn-link">t.me/{SITE.telegram}</span>
              </div>
            </div>

            <div className="cn-loc">
              <span className="cn-icon">
                <MapPin size={20} />
              </span>
              <div>
                <h3>
                  {city}
                  <br />
                  {area}
                </h3>
                <p>
                  <Clock size={13} /> {hours}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="cn-map">
            <iframe
              title="Luxury Electrical location"
              src={SITE.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}