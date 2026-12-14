import { SitePage, metadataFor } from "@/components/pages";
export const metadata = metadataFor("nl", "about");
export default function Page() {
  return <SitePage locale="nl" page="about" />;
}
