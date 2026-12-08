import { createPageMetadata } from "@/lib/cms/page-metadata";
import { createMetadata } from "@/config/metadata";

export const generateMetadata = () =>
  createPageMetadata({
    title: "Contact ClickMasters",
    description:
      "Contact ClickMasters about a blockchain project: send a short brief, speak with a solution architect on a free strategy call, then get a written scope.",
    path: "/contact",
  });

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
