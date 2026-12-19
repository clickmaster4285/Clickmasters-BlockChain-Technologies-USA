import Link from "next/link";
import { servicePath } from "@/lib/moved-service-urls";

export type ServiceCardData = {
  slug: string;
  title: string;
  eyebrow: string;
  short: string;
};

/**
 * Service card on the /services hub. A server component that receives only
 * what it shows: as a client component it was handed the whole service
 * object, so every card serialized its full page content into the RSC
 * payload (/services was 785 KB, Dec 2026 audit PF-05 / BCT-01), and its
 * staggered entrance delayed the last of ~160 cards by about 13 seconds.
 * Styling lives in the svc-* classes in app/styles.css: the hub renders
 * 100+ cards and every class string is sent twice (HTML + RSC payload).
 */
export default function ServiceCard({ service }: { service: ServiceCardData }) {
  return (
    <Link href={servicePath(service.slug)} className="svc-link">
      <article className="card tilt-card svc-card">
        <p className="svc-eyebrow">{service.eyebrow}</p>
        <h3 className="svc-title">{service.title}</h3>
        <p className="svc-short">{service.short}</p>
        <span className="svc-more">Learn more</span>
      </article>
    </Link>
  );
}
