import type { Metadata, Viewport } from "next";
import { Geist, Playfair_Display } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-serif-display",
  subsets: ["latin"],
});

const siteName = "Dave's Barber Shop";
const description =
  "Classic cuts and shaves at Dave's Barber Shop, 1601 Trapelo Rd, Waltham, MA 02451.";

// Favicon, icon, apple-icon, manifest, and Open Graph/Twitter images are
// supplied via file conventions in app/ (all generated from public/logo.png).
export const metadata: Metadata = {
  title: "Dave's Barber Shop | Waltham, MA",
  description,
  applicationName: siteName,
  appleWebApp: { title: siteName },
  openGraph: {
    type: "website",
    siteName,
    title: "Dave's Barber Shop | Waltham, MA",
    description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#8b5a2b",
};

// Structured data so search engines recognize the logo as the business logo.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BarberShop",
  name: siteName,
  description,
  logo: "/logo.png",
  image: "/logo.png",
  address: {
    "@type": "PostalAddress",
    streetAddress: "1601 Trapelo Rd",
    addressLocality: "Waltham",
    addressRegion: "MA",
    postalCode: "02451",
    addressCountry: "US",
  },
  sameAs: [
    "https://www.facebook.com/davesbarber123/",
    "https://www.instagram.com/davesbarbershop123",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
