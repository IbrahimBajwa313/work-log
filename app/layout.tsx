import type { Metadata, Viewport } from "next";
import { Inter, Noto_Nastaliq_Urdu } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { PwaShell } from "@/components/pwa/pwa-shell";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
// Not preloaded: browsers fetch it only when Urdu text is on the page.
const urdu = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  variable: "--font-urdu",
  preload: false,
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: {
    default: "Azkar — Morning, evening and namaz remembrance",
    template: "%s | Azkar",
  },
  description:
    "Read the morning, evening and namaz azkar from the Sunnah in Arabic with translation, count each one, and get a reminder after Fajr and after Asr.",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Azkar",
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
    apple: [{ url: "/pwa/apple-touch-icon.png", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#000000",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="mobile-web-app-capable" content="yes" />
        {/* Runs before first paint, so light mode never flashes dark and Urdu starts right-to-left. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.add("light");if(localStorage.getItem("lang")==="ur"){document.documentElement.lang="ur";document.documentElement.dir="rtl"}}catch(e){}`,
          }}
        />
      </head>
      <body className={`${inter.variable} ${urdu.variable} font-sans antialiased flex min-h-screen flex-col`}>
        <PwaShell />
        <SiteHeader />
        <div className="flex-1">{children}</div>
      </body>
    </html>
  );
}
