import type { MetadataRoute } from "next";
import { tagline } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Dave's Barber Shop",
    short_name: "Dave's Barber",
    // Shared by every page (including /link-test), so it carries no contact info.
    description: tagline,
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
