import { SitePage, metadataFor } from "@/components/pages";
export const metadata = metadataFor("nl", "products");
export default function Page() {
  return <SitePage locale="nl" page="products" />;
}
