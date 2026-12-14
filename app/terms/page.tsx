import { SitePage, metadataFor } from "@/components/pages";
export const metadata = metadataFor("nl", "terms");
export default function Page() {
  return <SitePage locale="nl" page="terms" />;
}
