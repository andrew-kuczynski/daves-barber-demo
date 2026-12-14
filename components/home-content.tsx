import {
  address,
  addressLine2,
  email,
  facebook,
  instagram,
  mapsUrl,
  omitNothing,
  siteJsonLd,
  tagline,
  type Omitted,
} from "@/lib/site";

const card =
  "rounded-xl border border-brand-300/40 bg-gradient-to-br from-surface to-brand-100/50 p-5 shadow-sm shadow-brand-900/10 dark:to-brand-900/40";

const gallery = [
  { src: "/images/img1.webp", alt: "Dave giving a customer a beard trim with clippers" },
  { src: "/images/img2.webp", alt: "Dave laughing while checking the appointment sheet" },
  { src: "/images/img3.webp", alt: "Dave and a fellow barber chatting with customers in the shop" },
  { src: "/images/img4.webp", alt: "Dave finishing a cut with a blow dryer" },
];

// Static class names so Tailwind can see them; keyed by number of visible cards.
const gridCols: Record<number, string> = {
  1: "",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

/**
 * The home page. Anything in `omit` is left out completely: page content,
 * links, and structured data. (Head metadata is handled by the route.)
 */
export function HomeContent({ omit = omitNothing }: { omit?: Omitted }) {
  const contactCards = [
    !omit.has("address") && {
      label: "Address",
      body: (
        <address className="mt-2 not-italic leading-relaxed">
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
            {address.street}
            <br />
            {addressLine2}
          </a>
        </address>
      ),
    },
    !omit.has("email") && {
      label: "Email",
      body: (
        <a href={`mailto:${email}`} className="mt-2 block break-all hover:text-accent">
          {email}
        </a>
      ),
    },
    !omit.has("facebook") && {
      label: "Facebook",
      body: (
        <a
          href={facebook}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 block hover:text-accent"
        >
          davesbarber123
        </a>
      ),
    },
    !omit.has("instagram") && {
      label: "Instagram",
      body: (
        <a
          href={instagram}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 block hover:text-accent"
        >
          @davesbarbershop123
        </a>
      ),
    },
  ].filter((c) => c !== false);

  return (
    <main className="flex-1">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd(omit)) }}
      />
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[420px] w-full overflow-hidden">
        <img
          src="/images/storefront.webp"
          alt="Brick storefront of Dave's Barber Shop with a barber pole by the window"
          width={2000}
          height={1117}
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-brand-500/30 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-900/95 via-brand-800/45 to-brand-700/10" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-5xl px-6 pb-12 text-white">
          <img
            src="/logo.png"
            alt="Dave's Barber Shop logo"
            width={462}
            height={462}
            className="mb-6 h-24 w-24 rounded-2xl shadow-lg ring-4 ring-brand-300/60 shadow-brand-900/50 sm:h-32 sm:w-32"
          />
          {!omit.has("address") && (
            <p className="text-sm uppercase tracking-[0.25em] text-brand-200">
              Waltham, Massachusetts
            </p>
          )}
          <h1 className="mt-2 font-serif text-5xl font-bold sm:text-7xl">
            Dave&apos;s Barber Shop
          </h1>
          <p className="mt-4 max-w-xl text-lg text-brand-50/90">
            {tagline}
          </p>
          {contactCards.length > 0 && (
            <a
              href="#visit"
              className="mt-6 inline-block rounded-full bg-gradient-to-r from-brand-500 to-brand-700 px-6 py-3 font-medium text-brand-50 shadow-lg shadow-brand-900/40 ring-1 ring-brand-300/40 transition hover:from-brand-400 hover:to-brand-600"
            >
              Visit us
            </a>
          )}
        </div>
      </section>

      {/* About */}
      <section className="mx-auto grid max-w-5xl items-center gap-10 px-6 py-20 md:grid-cols-2">
        <img
          src="/images/profile.webp"
          alt="Dave, owner of Dave's Barber Shop, holding a comb and scissors"
          width={1024}
          height={572}
          loading="lazy"
          className="w-full rounded-lg object-cover shadow-xl shadow-brand-900/20 ring-4 ring-brand-200/70 sepia-[.15]"
        />
        <div>
          <h2 className="font-serif text-3xl font-bold text-brand-800 after:mt-3 after:block after:h-1 after:w-16 after:rounded-full after:bg-gradient-to-r after:from-brand-500 after:to-brand-300 dark:text-brand-200">Meet Dave</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Owner and head barber{" "}
            <strong className="text-foreground">
              Dave Faeifdagjifjbi Okelolawitz
            </strong>{" "}
            runs a no-fuss, old-school shop
            {!omit.has("address") && " on Trapelo Road"}. Walk in, grab a
            seat, and leave looking sharp — whether it&apos;s a fade, a
            classic scissor cut, or a beard cleanup.
          </p>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-gradient-to-b from-surface via-brand-100/60 to-background py-20 dark:via-brand-900/40">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="font-serif text-3xl font-bold text-brand-800 after:mt-3 after:block after:h-1 after:w-16 after:rounded-full after:bg-gradient-to-r after:from-brand-500 after:to-brand-300 dark:text-brand-200">Inside the shop</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {gallery.map((img) => (
              <img
                key={img.src}
                src={img.src}
                alt={img.alt}
                width={1200}
                height={788}
                loading="lazy"
                className="aspect-[3/2] w-full rounded-lg object-cover ring-1 ring-brand-300/50 shadow-md shadow-brand-900/15 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-900/25"
              />
            ))}
          </div>
          {!omit.has("instagram") && (
            <p className="mt-8 text-muted">
              See more fresh cuts on{" "}
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent underline decoration-brand-300 underline-offset-4 hover:text-accent-dark"
              >
                Instagram @davesbarbershop123
              </a>
            </p>
          )}
        </div>
      </section>

      {/* Visit / Contact */}
      {contactCards.length > 0 && (
        <section id="visit" className="mx-auto max-w-5xl px-6 py-20">
          <h2 className="font-serif text-3xl font-bold text-brand-800 after:mt-3 after:block after:h-1 after:w-16 after:rounded-full after:bg-gradient-to-r after:from-brand-500 after:to-brand-300 dark:text-brand-200">Visit us</h2>
          <div className={`mt-8 grid gap-6 ${gridCols[contactCards.length]}`}>
            {contactCards.map((c) => (
              <div key={c.label} className={card}>
                <h3 className="text-sm font-semibold uppercase tracking-widest text-accent">
                  {c.label}
                </h3>
                {c.body}
              </div>
            ))}
          </div>
        </section>
      )}

      <footer className="bg-gradient-to-b from-brand-700 to-brand-900 py-10 text-center text-sm text-brand-100">
        <img
          src="/logo.png"
          alt="Dave's Barber Shop logo"
          width={462}
          height={462}
          loading="lazy"
          className="mx-auto mb-4 h-16 w-16 rounded-xl ring-2 ring-brand-300/60"
        />
        Dave&apos;s Barber Shop · Owner: Dave
        Faeifdagjifjbi Okelolawitz
      </footer>
    </main>
  );
}
