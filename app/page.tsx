import { SitePage, metadataFor } from "@/components/pages";
export const metadata = metadataFor("nl", "home");
export default function Page() {
  return <SitePage locale="nl" page="home" />;
}
