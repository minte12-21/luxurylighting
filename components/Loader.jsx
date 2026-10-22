"use client";
import { useEffect, useState } from "react";
import "./Loader.css";

export default function Loader() {
  const [hide, setHide] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const finish = () => setTimeout(() => setHide(true), 800);
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish);
    return () => window.removeEventListener("load", finish);
  }, []);

  useEffect(() => {
    if (!hide) return;
    const t = setTimeout(() => setGone(true), 700);
    return () => clearTimeout(t);
  }, [hide]);

  if (gone) return null;

  return (
    <div className={`ld ${hide ? "ld-hide" : ""}`} role="status" aria-label="Loading">
      <div className="ld-box">
        <span className="ld-ring" />
        <span className="ld-ring ld-ring-2" />
        <img src="/images/logo.png" alt="" className="ld-logo" />
      </div>
      <p className="ld-text">
        LUXURY <b>ELECTRICAL</b>
      </p>
    </div>
  );
}
