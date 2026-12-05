"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";

const businessReferences = [
  ["Shelly’s Farm", "Agriculture and farm supply"],
  ["Awadaland Interior Ltd", "Interior and space design"],
  ["Master’s Pool", "Pool and leisure"],
  ["Tiano Hotels", "Hospitality"],
  ["Toby’s Electrical", "Electrical services"]
];

export function HeroShowcase() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % 2), 6500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <aside className="hero-showcase" aria-label="Wapgudys business information">
      <div className="showcase-top">
        <span>WAPGUDYS / IN FOCUS</span>
        <span>0{active + 1} — 02</span>
      </div>

      <div className="showcase-stage">
        <article className={active === 0 ? "showcase-slide is-active" : "showcase-slide"} aria-hidden={active !== 0}>
          <div className="showcase-kicker">
            <span>01 / BUSINESS CREDENTIAL</span>
            <span>REGISTRATION RECORD</span>
          </div>
          <div className="cac-preview credential-preview">
            <div className="credential-document">
              <span>WAPGUDYS ENTERPRISE</span>
              <strong>Business registration document</strong>
              <small>Corporate Affairs Commission · Nigeria</small>
              <a href="https://ibb.co/Xmf80yv" target="_blank" rel="noreferrer">
                Open original document <ExternalLink size={13} />
              </a>
            </div>
          </div>
          <div className="showcase-caption">
            <strong>Business registration information.</strong>
            <span>Open the original document to review the registration record.</span>
          </div>
        </article>

        <article className={active === 1 ? "showcase-slide is-active" : "showcase-slide"} aria-hidden={active !== 1}>
          <div className="showcase-kicker">
            <span>02 / BUSINESS REFERENCES</span>
            <span>SELECTED REFERENCES</span>
          </div>
          <div className="showcase-partners">
            {businessReferences.map(([name, description]) => (
              <div key={name}>
                <b>{name}</b>
                <small>{description}</small>
              </div>
            ))}
          </div>
          <div className="showcase-caption">
            <strong>Business relationships across sectors.</strong>
            <span>Names are presented as references; individual logos and case studies will be added when approved assets are available.</span>
          </div>
        </article>
      </div>

      <div className="showcase-controls">
        <button type="button" aria-label="Previous slide" onClick={() => setActive((value) => (value + 1) % 2)}>
          <ArrowLeft size={15} />
        </button>
        <div>
          <button type="button" aria-label="Show business credential" aria-pressed={active === 0} className={active === 0 ? "active" : ""} onClick={() => setActive(0)} />
          <button type="button" aria-label="Show business references" aria-pressed={active === 1} className={active === 1 ? "active" : ""} onClick={() => setActive(1)} />
        </div>
        <button type="button" aria-label="Next slide" onClick={() => setActive((value) => (value + 1) % 2)}>
          <ArrowRight size={15} />
        </button>
      </div>
    </aside>
  );
}
