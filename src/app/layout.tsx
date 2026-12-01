import type { Metadata, Viewport } from "next";
import { Instrument_Serif, JetBrains_Mono, Space_Grotesk, Syne } from "next/font/google";
import { Navbar } from "@/features/layout/navigation/Navbar";
import { Footer } from "@/features/layout/footer/Footer";
import { CosmicCursorGlow } from "@/components/ui/CosmicCursorGlow";
import { QualityTierProvider } from "@/providers/QualityTierProvider";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const syne = Syne({
  weight: ["500", "600", "700", "800"],
  variable: "--font-syne",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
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
  themeColor: "#04060C",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${syne.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} dark h-full antialiased`}
    >
      <body className="relative flex min-h-full flex-col bg-[var(--bg)] text-[var(--text)]">
        <QualityTierProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[var(--z-skip)] focus:rounded-full focus:bg-[var(--text)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#04060C]"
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
