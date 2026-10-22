"use client";
import { Send } from "lucide-react";
import { SITE } from "../lib/config";
import "./FloatingTelegram.css";

export default function FloatingTelegram() {
  return (
    <a
      href={`https://t.me/${SITE.inbox}`}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-telegram"
      aria-label="Chat on Telegram"
    >
      <div className="telegram-tooltip">Chat on Telegram</div>
      <Send size={28} className="telegram-icon" />
    </a>
  );
}