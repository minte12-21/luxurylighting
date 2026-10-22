import { Phone, Send, MapPin, Clock, Link2 } from "lucide-react";
import Reveal from "./Reveal";
import { SITE } from "../lib/config";
import "./Contact.css";

// +251911948627 -> 0911948627
const local = (p) => "0" + p.replace("+251", "");

export default function Contact() {
  return (
    <section id="contact" className="cn">
      <div className="container">
        <Reveal>
          <div className="cn-band">
            {/* Order by call */}
            <div className="cn-call">
              <div className="cn-title">
                <span className="cn-icon">
                  <Phone size={20} />
                </span>
                <h3>Order by Call</h3>
              </div>
              <div className="cn-phones">
                {SITE.phones.map((p) => (
                  <a key={p} href={`tel:${p}`}>
                    {local(p)}
                  </a>
                ))}
              </div>
            </div>

            {/* Telegram */}
            <div className="cn-tg">
              <div className="cn-title">
                <span className="cn-icon cn-icon-tg">
                  <Send size={20} />
                </span>
                <div>
                  <small>Inbox me</small>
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
                  <Send size={15} /> Join <Link2 size={15} />
                </a>
                <span className="cn-link">t.me/{SITE.telegram}</span>
              </div>
            </div>

            {/* Location */}
            <div className="cn-loc">
              <span className="cn-icon">
                <MapPin size={20} />
              </span>
              <div>
                <h3>
                  {SITE.address.split(",")[0]}
                  <br />
                  {SITE.area}
                </h3>
                <p>
                  <Clock size={13} /> {SITE.hours}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}