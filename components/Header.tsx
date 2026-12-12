"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { NAV, CONTACT } from "@/lib/content";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  // Highlight the section in the middle of the screen.
  useEffect(() => {
    const ids = ["home", ...NAV.map((n) => n.id)];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    els.forEach((el) => io.observe(el));
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Lock page scroll while the mobile menu is open; close it on Escape or when resizing to desktop.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1180 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  // Mobile menu: close first, release the scroll lock, then scroll to the section.
  const go = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setOpen(false);
    document.documentElement.style.overflow = "";
    requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (!el) return;
      const top = el.getBoundingClientRect().top + window.scrollY - (document.querySelector(".header") as HTMLElement).offsetHeight;
      window.scrollTo({ top, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      history.replaceState(null, "", `#${id}`);
    });
  };

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className={`header${scrolled ? " scrolled" : ""}`}>
        <a href="#home" className="logo" aria-label="Bharata Kalanjali, back to top" translate="no">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/media/logo.svg" alt="Bharata Kalanjali" width={220} height={30} />
        </a>
        <nav className="nav" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={`link${active === n.id ? " active" : ""}`} aria-current={active === n.id ? "true" : undefined}>
              {n.label}
            </a>
          ))}
          <a className="btn btn-terra" href={`mailto:${CONTACT.email}?subject=Admissions%20enquiry`}>
            Admissions
          </a>
        </nav>
        <button className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mnav" onClick={() => setOpen((o) => !o)}>
          <span />
        </button>
      </header>
      <nav id="mnav" className={`mnav${open ? " open" : ""}`} aria-label="Mobile" hidden={!open}>
        {NAV.map((n) => (
          <a key={n.id} href={`#${n.id}`} onClick={(e) => go(e, n.id)}>
            {n.label}
          </a>
        ))}
        <a className="btn btn-terra" href={`mailto:${CONTACT.email}?subject=Admissions%20enquiry`}>
          Admissions
        </a>
      </nav>
    </>
  );
}
