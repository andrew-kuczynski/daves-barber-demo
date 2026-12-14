import type { Metadata } from "next";

export const siteName = "Dave's Barber Shop";
export const tagline = "Classic cuts, hot-towel shaves, and good conversation.";

export const address = {
  street: "1601 Trapelo Rd",
  locality: "Waltham",
  region: "MA",
  postalCode: "02451",
  country: "US",
};
export const addressLine2 = `${address.locality}, ${address.region} ${address.postalCode}`;
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${address.street}, ${addressLine2}`,
)}`;
export const email = "gpiynyudnd_1794581723@tfbnw.net";
export const facebook = "https://www.facebook.com/davesbarber123/";
export const instagram = "https://www.instagram.com/davesbarbershop123";

/** Pieces of contact info that /link-test can hide via ?omit=a,b,c. */
export const omittableKeys = ["address", "email", "facebook", "instagram"] as const;
export type OmitKey = (typeof omittableKeys)[number];
export type Omitted = ReadonlySet<OmitKey>;

export const omitNothing: Omitted = new Set();

/** Parses a comma separated ?omit= value, ignoring case, whitespace, and unknown keys. */
export function parseOmit(value: string | string[] | undefined): Omitted {
  const raw = Array.isArray(value) ? value.join(",") : (value ?? "");
  return new Set(
    raw
      .split(",")
      .map((s) => s.trim().toLowerCase())
      .filter((s): s is OmitKey => (omittableKeys as readonly string[]).includes(s)),
  );
}

export function siteTitle(omit: Omitted = omitNothing) {
  return omit.has("address") ? siteName : `${siteName} | ${address.locality}, ${address.region}`;
}

export function siteDescription(omit: Omitted = omitNothing) {
  return omit.has("address")
    ? `Classic cuts and shaves at ${siteName}.`
    : `Classic cuts and shaves at ${siteName}, ${address.street}, ${addressLine2}.`;
}

/** Title, description, and Open Graph metadata, minus anything omitted. */
export function siteMetadata(omit: Omitted = omitNothing): Metadata {
  const title = siteTitle(omit);
  const description = siteDescription(omit);
  return {
    title,
    description,
    openGraph: { type: "website", siteName, title, description },
  };
}

/** schema.org structured data so search engines recognize the business and its logo. */
export function siteJsonLd(omit: Omitted = omitNothing) {
  const sameAs = [
    !omit.has("facebook") && facebook,
    !omit.has("instagram") && instagram,
  ].filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "BarberShop",
    name: siteName,
    description: siteDescription(omit),
    logo: "/logo.png",
    image: "/logo.png",
    ...(!omit.has("address") && {
      address: {
        "@type": "PostalAddress",
        streetAddress: address.street,
        addressLocality: address.locality,
        addressRegion: address.region,
        postalCode: address.postalCode,
        addressCountry: address.country,
      },
    }),
    ...(sameAs.length > 0 && { sameAs }),
  };
}
