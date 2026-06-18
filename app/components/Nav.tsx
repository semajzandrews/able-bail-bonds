"use client";

import { useEffect, useState } from "react";

const PHONE = "(973) 672-0404";
const TEL = "tel:+19736720404";

export default function Nav() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={"nav" + (solid ? " nav--solid" : "")}>
      <a href="#top" className="nav-brand" aria-label="Able Bail Bonds, home">
        <span className="nav-mark" aria-hidden="true" />
        <span className="nav-name">
          <span className="nav-name-t">Able Bail Bonds</span>
          <span className="nav-sub">Orange, New Jersey</span>
        </span>
      </a>
      <nav className="nav-links" aria-label="Primary">
        <a href="#how">How it works</a>
        <a href="#help">What we do</a>
        <a href="#coverage">Coverage</a>
      </nav>
      <a href={TEL} className="nav-cta" aria-label={"Call Able Bail Bonds at " + PHONE}>
        <span className="nav-cta-dot" aria-hidden="true" />
        <span className="nav-cta-full">Call {PHONE}</span>
        <span className="nav-cta-min">Call</span>
      </a>
    </header>
  );
}
