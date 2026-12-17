import type { Metadata, Viewport } from "next";
import { Big_Shoulders, IBM_Plex_Mono, IBM_Plex_Sans, Unbounded } from "next/font/google";
import { Navbar } from "@/features/layout/navigation/Navbar";
import { Footer } from "@/features/layout/footer/Footer";
import { CosmicCursorGlow } from "@/components/ui/CosmicCursorGlow";
import { QualityTierProvider } from "@/providers/QualityTierProvider";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  weight: ["400", "500", "600"],
  variable: "--font-plex-sans",
  subsets: ["latin"],
  display: "swap",
});

/* Condensed launch-vehicle signage for headlines */
const bigShoulders = Big_Shoulders({
  variable: "--font-display-face",
  subsets: ["latin"],
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
  subsets: ["latin"],
  display: "swap",
});

/* Extended wordmark face, used only for the footer signature */
const unbounded = Unbounded({
  weight: ["800", "900"],
  variable: "--font-wordmark",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://boxode.org"),
  title: {
    default: "Boxode — Open-Source Software & Developer Tools",
    template: "%s | Boxode",
  },
  description:
    "Boxode is an independent open-source software division crafting architectural UI primitives, local-first applications, and privacy-respecting creative tools.",
  keywords: [
    "Boxode",
    "boxode.org",
    "open source",
    "developer tools",
    "DuneUI",
    "DuneUI Icons",
    "ClearCut Studio",
    "Looma One",
    "local-first software",
    "Tailwind CSS v4",
    "WebAssembly",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon/favicon.ico" },
      { url: "/favicon/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/favicon/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/favicon/site.webmanifest",
  openGraph: {
    type: "website",
    url: "https://boxode.org",
    siteName: "Boxode",
    title: "Boxode — Open-Source UI Primitives & Local-First Apps",
    description:
      "DuneUI components for Tailwind CSS v4, 1,818 SVG icons, ClearCut Studio (WASM + BYOK AI), and Looma One (Rust + Tauri v2).",
  },
  twitter: {
    card: "summary_large_image",
    site: "@BoxodeHQ",
    title: "Boxode — Open-Source UI Primitives & Local-First Apps",
    description:
      "Open-source Tailwind v4 primitives, 1,818 SVG icons, and local-first apps built in public.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#060608",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${plexSans.variable} ${bigShoulders.variable} ${plexMono.variable} ${unbounded.variable} dark h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col bg-[var(--bg)] text-[var(--text)]">
        <QualityTierProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[var(--z-skip)] focus:rounded-[3px] focus:bg-[var(--text)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#060608]"
          >
            Skip to main content
          </a>

          {/* Subtle cosmic grain layer */}
          <div
            aria-hidden="true"
            className="cosmic-grain pointer-events-none fixed inset-0 z-[var(--z-starfield)]"
          />
          <CosmicCursorGlow />

          <Navbar />
          <main id="main-content" className="relative z-[var(--z-content)] flex-1">
            {children}
          </main>
          <Footer />
        </QualityTierProvider>
      </body>
    </html>
  );
}
