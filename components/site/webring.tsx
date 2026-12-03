import { SITE_URL } from "@/lib/data/site"

// Cal Webring member widget. `current` must match the URL listed for this site
// in the webring's members.ts (https://honeyberries.net, no trailing slash).
// Plain <a>/<img> on purpose: these are external redirect endpoints, so
// next/link prefetching and next/image optimization would only get in the way.
const RING = "https://calwebring.com"
const current = encodeURIComponent(SITE_URL)

export function Webring() {
  return (
    <nav
      aria-label="Cal Webring"
      className="mx-auto flex items-center justify-center gap-2 py-6 font-mono text-xs"
    >
      <a href={`${RING}/prev?current=${current}`} aria-label="Previous site in Cal Webring">
        ←
      </a>
      <a href={RING} aria-label="Cal Webring">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${RING}/badge.png`} width={36} alt="Cal Webring" />
      </a>
      <a href={`${RING}/next?current=${current}`} aria-label="Next site in Cal Webring">
        →
      </a>
    </nav>
  )
}
