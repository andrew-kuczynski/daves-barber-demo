import { Suspense } from "react";
import type { Metadata } from "next";
import { HomeContent } from "@/components/home-content";
import { parseOmit, siteMetadata } from "@/lib/site";

/**
 * /link-test?omit=facebook,instagram,address,email
 *
 * Renders the home page with the listed pieces of contact info removed
 * everywhere: page content, the Visit section, structured data, and head
 * metadata (title, description, Open Graph). Unknown keys are ignored.
 */
export async function generateMetadata({
  searchParams,
}: PageProps<"/link-test">): Promise<Metadata> {
  const omit = parseOmit((await searchParams).omit);
  return {
    ...siteMetadata(omit),
    robots: { index: false, follow: false },
  };
}

async function FilteredHome({ searchParams }: PageProps<"/link-test">) {
  return <HomeContent omit={parseOmit((await searchParams).omit)} />;
}

// Reading searchParams makes this route render at request time.
export default function LinkTestPage(props: PageProps<"/link-test">) {
  return (
    <Suspense>
      <FilteredHome {...props} />
    </Suspense>
  );
}
