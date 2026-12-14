import type { Metadata, Viewport } from "next";
import { Geist, Playfair_Display } from "next/font/google";
import { siteMetadata, siteName } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-serif-display",
  subsets: ["latin"],
});

// Favicon, icon, apple-icon, manifest, and Open Graph/Twitter images are
// supplied via file conventions in app/ (all generated from public/logo.png).
export const metadata: Metadata = {
  ...siteMetadata(),
  applicationName: siteName,
  appleWebApp: { title: siteName },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#8b5a2b",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
