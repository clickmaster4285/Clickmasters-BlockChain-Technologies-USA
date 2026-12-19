// /templates/category/<slug>: static category landing pages (allow-list in
// config/listing-categories.ts; middleware.ts 301s other categories).
import { notFound } from "next/navigation";
import HubView, { generateMetadata as hubMetadata } from "../../hub-view";
import { INDEXABLE_LISTING_CATEGORIES } from "@/config/listing-categories";

type Props = { params: Promise<{ category: string }> };

const CATEGORIES = INDEXABLE_LISTING_CATEGORIES["/templates"] ?? [];

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIES.map((category) => ({ category }));
}

async function categoryOf(params: Props["params"]) {
  const { category } = await params;
  if (!CATEGORIES.includes(category)) notFound();
  return category;
}

export async function generateMetadata({ params }: Props) {
  const category = await categoryOf(params);
  return hubMetadata({ searchParams: Promise.resolve({ category }) });
}

export default async function Page({ params }: Props) {
  const category = await categoryOf(params);
  return <HubView searchParams={Promise.resolve({ category })} />;
}
