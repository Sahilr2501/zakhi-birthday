import type { Metadata, Viewport } from "next";
import { Dancing_Script, DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["500", "600", "700"],
});

const dancing = Dancing_Script({
  subsets: ["latin"],
  variable: "--font-dancing",
  weight: ["500", "700"],
});

const dm = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Zakhi's Birthday Surprise",
  description: "A romantic birthday journey from Sahil to Zakhi.",
};

export const viewport: Viewport = {
  themeColor: "#fff1f2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dancing.variable} ${dm.variable} h-full antialiased`}
    >
      <body className="min-h-dvh font-sans text-ink">{children}</body>
    </html>
  );
}
