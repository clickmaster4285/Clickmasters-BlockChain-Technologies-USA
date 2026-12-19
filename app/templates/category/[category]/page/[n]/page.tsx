// /templates/category/<slug>/page/<n>: rendered on first request, then cached.
import { notFound } from "next/navigation";
import HubView, { generateMetadata as hubMetadata } from "../../../../hub-view";
import { INDEXABLE_LISTING_CATEGORIES } from "@/config/listing-categories";

type Props = { params: Promise<{ category: string; n: string }> };

const CATEGORIES = INDEXABLE_LISTING_CATEGORIES["/templates"] ?? [];

export function generateStaticParams() {
  return [];
}

async function filterOf(params: Props["params"]) {
  const { category, n } = await params;
  if (!CATEGORIES.includes(category) || !/^[1-9]\d*$/.test(n)) notFound();
  return { category, page: n };
}

export async function generateMetadata({ params }: Props) {
  return hubMetadata({ searchParams: Promise.resolve(await filterOf(params)) });
}

export default async function Page({ params }: Props) {
  return <HubView searchParams={Promise.resolve(await filterOf(params))} />;
}
