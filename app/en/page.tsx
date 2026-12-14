import { SitePage, metadataFor } from "@/components/pages";
export const metadata = metadataFor("en", "home");
export default function Page() {
  return <SitePage locale="en" page="home" />;
}
