import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dave's Barber Shop",
    short_name: "Dave's Barber",
    description:
      "Classic cuts and shaves at Dave's Barber Shop, 1601 Trapelo Rd, Waltham, MA 02451.",
    start_url: "/",
    display: "standalone",
    background_color: "#f6ebdf",
    theme_color: "#8b5a2b",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      {
        src: "/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
