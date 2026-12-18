// /tools: static entry. The listing lives in ./hub-view.tsx and is shared with
// /tools/page/[n] and /tools/category/[category]. Reading searchParams here made every
// request render on demand (Dec 2026 audit PF-05 / BCT-05).
import HubView, { generateMetadata as hubMetadata } from "./hub-view";

export function generateMetadata() {
  return hubMetadata({ searchParams: Promise.resolve({}) });
}

export default function Page() {
  return <HubView searchParams={Promise.resolve({})} />;
}
