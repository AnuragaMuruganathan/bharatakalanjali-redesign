"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

/**
 * Scroll reveals (once, transform + opacity only, no pinning) and the footer-height variable
 * that lets the last section and the footer share one screen.
 *
 * One IntersectionObserver drives every reveal: the browser reports what scrolled in, and GSAP
 * animates each batch. Nothing measures layout at start-up, which kept phones busy for ~0.5 s
 * when each element had its own ScrollTrigger.
 */
/** One gold glint through a heading's letters, then back to plain text. */
function glint(el: HTMLElement) {
  const color = getComputedStyle(el).color;
  el.style.setProperty("--base", color);
  // Light text sits on a dark tile: use the brighter gold pair there
  const [r, g, bl] = (color.match(/\d+/g) ?? ["0", "0", "0"]).map(Number);
  const light = 0.299 * r + 0.587 * g + 0.114 * bl > 140;
  el.classList.add("glint");
  el.classList.toggle("on-dark-text", light);
  el.addEventListener("animationend", () => el.classList.remove("glint", "on-dark-text"), { once: true });
}

/** One sweep of golden light across a photo as it appears. */
function flash(el: HTMLElement) {
  el.classList.add("flash");
  el.addEventListener("animationend", () => el.classList.remove("flash"), { once: true });
}

export default function Motion() {
  useGSAP(() => {
    if (document.documentElement.classList.contains("rm")) return;

    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-kinetic], [data-reveal]"));
    const order = new Map<Element, number>(targets.map((el, k) => [el, k]));
    const pending = new Set<Element>(targets);

    const io = new IntersectionObserver(
      (entries) => {
        // Reveal what is on screen, and anything already above it (reload mid-page, menu jumps).
        const hits = entries.filter((e) => e.isIntersecting || e.boundingClientRect.bottom < 0);
        if (!hits.length) return;
        // A fast jump can skip an element without it ever intersecting, so it gets no callback.
        // Everything earlier in the page than the furthest hit is revealed along with it.
        const last = Math.max(...hits.map((e) => order.get(e.target) ?? -1));
        const shown = targets.filter((el, k) => pending.has(el) && (k <= last || hits.some((e) => e.target === el)));
        shown.forEach((el) => {
          pending.delete(el);
          io.unobserve(el);
        });

        const blocks: HTMLElement[] = [];
        shown.forEach((el) => {
          if (el.hasAttribute("data-kinetic")) {
            gsap.to(el.querySelectorAll(".wi"), {
              y: 0,
              yPercent: 0,
              duration: 0.9,
              ease: "power4.out",
              stagger: 0.06,
              onComplete: () => glint(el),
            });
          } else {
            blocks.push(el);
          }
        });
        if (blocks.length) {
          const each = Math.min(0.04, 0.25 / blocks.length);
          gsap.to(blocks, { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: "power3.out", stagger: each, overwrite: true });
          // Photos catch the light as they settle, a little after their own reveal starts
          blocks.forEach((el, k) => {
            if (el.matches(".tile.zoom")) gsap.delayedCall(0.3 + k * each, () => flash(el));
          });
        }
      },
      { rootMargin: "0px 0px 0px 0px" },
    );

    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });

  useEffect(() => {
    const footer = document.querySelector<HTMLElement>(".footer");
    if (!footer) return;
    // the footer is a glass panel inset from the page edge, so its margins count too
    const set = () => {
      const cs = getComputedStyle(footer);
      const h = footer.offsetHeight + parseFloat(cs.marginTop) + parseFloat(cs.marginBottom);
      document.documentElement.style.setProperty("--footer-h", `${h}px`);
    };
    set();
    const ro = new ResizeObserver(set);
    ro.observe(footer);
    return () => ro.disconnect();
  }, []);

  return null;
}
