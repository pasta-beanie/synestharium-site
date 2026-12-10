import type { Metadata } from "next";
import Link from "next/link";
import { ClosestTransmission } from "@/app/_ui/closest-transmission";
import { transmissions } from "@/lib/archive";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return <main id="main" className="wrap page">
    <p className="eyebrow mono">404</p>
    <h1>Page not found</h1>
    <p className="intro">That page doesn’t exist or has moved. If you were looking for a transmission, all {transmissions.length} are
      in one place, with a search.</p>
    <ClosestTransmission options={transmissions.map(({ slug, title }) => ({ slug, title }))} />
    <div className="actions">
      <Link className="button primary" href="/transmissions">Browse transmissions</Link>
      <Link className="button secondary" href="/">Synestharium home</Link>
    </div>
    <p className="page-foot">Members: <Link href="/edition">this month&rsquo;s edition</Link>.</p>
  </main>;
}
