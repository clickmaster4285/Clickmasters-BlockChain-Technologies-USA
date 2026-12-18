// Internal target for letter/search filters (/templates/search/<q>, …): these
// depend on the query, so this route stays dynamic. middleware.ts rewrites
// the public path here and sets the header; a direct request 404s.
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import HubView, { generateMetadata as hubMetadata } from "../hub-view";

type Props = { searchParams: Promise<Record<string, string | undefined>> };

async function guard() {
  if ((await headers()).get("x-listing-path-rewrite") !== "1") notFound();
}

export async function generateMetadata({ searchParams }: Props) {
  await guard();
  return hubMetadata({ searchParams });
}

export default async function Page({ searchParams }: Props) {
  await guard();
  return <HubView searchParams={searchParams} />;
}
