import { SitePage, metadataFor } from "@/components/pages";

export const metadata = metadataFor("nl", "pricing");

export default function Page() {
  return <SitePage locale="nl" page="pricing" />;
}
