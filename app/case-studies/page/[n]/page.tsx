// /case-studies/page/<n>: static listing pages 2..N. middleware.ts sends ?page=<n>
// here and /case-studies/page/1 to /case-studies; the view 404s pages past the last one.
import { notFound } from "next/navigation";
import HubView, { generateMetadata as hubMetadata } from "../../hub-view";
import { listingPageParams } from "@/lib/listing-pagination";

type Props = { params: Promise<{ n: string }> };

export function generateStaticParams() {
  return listingPageParams("case-studies");
}

async function pageOf(params: Props["params"]) {
  const { n } = await params;
  if (!/^[1-9]\d*$/.test(n)) notFound();
  return n;
}

export async function generateMetadata({ params }: Props) {
  const page = await pageOf(params);
  return hubMetadata({ searchParams: Promise.resolve({ page }) });
}

export default async function Page({ params }: Props) {
  const page = await pageOf(params);
  return <HubView searchParams={Promise.resolve({ page })} />;
}
