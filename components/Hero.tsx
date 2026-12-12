"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { HERO_SLIDES, CONTACT } from "@/lib/content";
import { Arrow } from "./ui";

gsap.registerPlugin(useGSAP);

const WORDS = ["Bharata", "Kalānjali"];

export default function Hero() {
  const [i, setI] = useState(0);
  const root = useRef<HTMLElement>(null);

  // Auto crossfade, no controls and no counters. Pauses while the tab is hidden
  // or the hero is scrolled out of view; off entirely under reduced motion.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    if (root.current) io.observe(root.current);
    const t = setInterval(() => {
      if (visible && !document.hidden) setI((v) => (v + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => {
      clearInterval(t);
      io.disconnect();
    };
  }, []);

  useGSAP(
    () => {
      if (document.documentElement.classList.contains("rm")) return;
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.to(".ch", { y: 0, yPercent: 0, duration: 1.1, stagger: 0.035 }, 0.15)
        .from(".hero-copy p", { opacity: 0, y: 18, duration: 0.8 }, 0.75)
        .from(".hero-copy .btn", { opacity: 0, y: 14, duration: 0.7, stagger: 0.08 }, 0.9)
        // then a gold glint runs through the name, again every few seconds
        .call(() => root.current?.querySelector("h1")?.classList.add("glint"), [], 1.9);
    },
    { scope: root }
  );

  return (
    <section id="home" className="frame hero" ref={root} aria-label="Welcome">
      {HERO_SLIDES.map((s, k) => (
        <div key={s.src} className={`hero-slide${k === i ? " on" : ""}`} aria-hidden={k !== i}>
          <picture>
            {/* Tall screens get a portrait crop instead of a cropped-down landscape file */}
            <source media="(max-aspect-ratio: 3/4)" srcSet={`${s.src}-m.webp`} width={760} height={1350} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${s.src}.webp`}
              srcSet={`${s.src}-sm.webp 960w, ${s.src}.webp ${s.w}w`}
              sizes="100vw"
              width={s.w}
              height={s.h}
              alt={s.alt}
              style={{ objectPosition: s.pos }}
              fetchPriority={k === 0 ? "high" : "low"}
              loading={k === 0 ? "eager" : "lazy"}
              decoding="async"
            />
          </picture>
        </div>
      ))}
      <div className="hero-shade" />
      <div className="hero-copy">
        <h1 aria-label="Bharata Kalānjali" translate="no">
          {WORDS.map((w, wi) => (
            <span key={w} aria-hidden="true">
              <span className="line">
                {Array.from(w).map((c, ci) => (
                  <span key={ci} className="ch">
                    {c}
                  </span>
                ))}
              </span>
              {wi < WORDS.length - 1 ? " " : null}
            </span>
          ))}
        </h1>
        <p>Bharatanatyam in Chennai since 1968.</p>
        <div className="ctas">
          <a className="btn btn-terra" href="#programs">
            Explore programs <Arrow />
          </a>
          <a className="btn btn-ghost" href={`mailto:${CONTACT.email}?subject=Admissions%20enquiry`}>
            Admissions open
          </a>
        </div>
      </div>
    </section>
  );
}
