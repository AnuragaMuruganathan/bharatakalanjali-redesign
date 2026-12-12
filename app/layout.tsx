import type { Metadata, Viewport } from "next";
import { Galada } from "next/font/google";
import "./globals.css";

// Galada: the closest Google Font to the slanted, wedge-stroked
// calligraphy of the Bharata Kalanjali wordmark. Used for the whole site.
const galada = Galada({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
  variable: "--font-logo",
});

export const metadata: Metadata = {
  title: "Bharata Kalanjali | Bharatanatyam school in Chennai since 1968",
  description:
    "Bharata Kalanjali, founded in 1968 by Shanta and V.P. Dhananjayan, trains dancers in Natya, music, yoga and Kalari at Taramani, Chennai.",
};

export const viewport: Viewport = {
  themeColor: "#edf0f0",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={galada.variable}>
      <head>
        <script
          // Hide reveal targets only when JS runs, so content never stays hidden without it.
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('js');if(matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('rm');",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
