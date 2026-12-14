import { notFound } from "next/navigation";
import { SitePage, metadataFor } from "@/components/pages";
import { productIds } from "@/lib/site";
export const dynamicParams = false;
type Props = { params: Promise<{ id: string }> };
export function generateStaticParams() {
  return productIds.map((id) => ({ id }));
}
async function resolve({ params }: Props) {
  const { id } = await params;
  return productIds.find((p) => p === id) ?? notFound();
}
export async function generateMetadata(props: Props) {
  return metadataFor("nl", await resolve(props));
}
export default async function Page(props: Props) {
  return <SitePage locale="nl" page={await resolve(props)} />;
}
