import Image from "next/image";
import type { ReactNode } from "react";

/** Heading split into words; each word rises inside its own clipped box (kinetic typography). */
export function Kinetic({
  text,
  as = "h2",
  className = "h2",
  id,
}: {
  text: string;
  as?: "h2" | "h3";
  className?: string;
  id?: string;
}) {
  const Tag = as;
  const words = text.split(" ");
  return (
    <Tag className={className} data-kinetic id={id} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className="w">
            <span className="wi">{w}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}

type PicProps = {
  src: string;
  alt: string;
  w: number;
  h: number;
  sizes: string;
  pos?: string;
  priority?: boolean;
  className?: string;
  /** A 640px "-sm" variant exists next to the file: phones get it through <picture>. */
  sm?: boolean;
};

/** Fills its tile with object-fit: cover. Images are pre-sized WebP, served as-is (images.unoptimized). */
export function Pic({
  src,
  alt,
  w,
  h,
  sizes,
  pos,
  priority,
  className = "media",
  sm,
}: PicProps) {
  if (sm) {
    const base = src.replace(/\.webp$/, "");
    // Phones get the 640px file; larger screens get the full file, because cover-cropped tiles
    // often need more pixels than their width suggests (a srcset width hint can't express that).
    return (
      <picture>
        <source media="(max-width: 640px)" srcSet={`${base}-sm.webp`} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          width={w}
          height={h}
          alt={alt}
          className={className}
          style={pos ? { objectPosition: pos } : undefined}
          loading="lazy"
          decoding="async"
        />
      </picture>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      width={w}
      height={h}
      sizes={sizes}
      className={className}
      style={pos ? { objectPosition: pos } : undefined}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      decoding="async"
    />
  );
}

export function Arrow() {
  return (
    <svg
      className="arr"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function IconInstagram() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function IconFacebook() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M14 8.5V6.8c0-.8.5-1 1-1h2V2.2h-2.8C11.1 2.2 10.4 4.5 10.4 6v2.5H8v3.6h2.4V22H14v-9.9h2.7l.4-3.6H14z" />
    </svg>
  );
}

export function Tile({
  className = "",
  children,
  reveal = "up",
  label,
}: {
  className?: string;
  children?: ReactNode;
  reveal?: "up" | "img" | "none";
  label?: string;
}) {
  return (
    <div
      className={`tile ${className}`}
      data-reveal={
        reveal === "none" ? undefined : reveal === "img" ? "img" : ""
      }
      aria-label={label}
    >
      {children}
    </div>
  );
}
