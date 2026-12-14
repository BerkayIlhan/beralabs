import { notFound } from "next/navigation";
import { SitePage, metadataFor } from "@/components/pages";
import { pageIds, paths } from "@/lib/home/locales";
export const dynamicParams = false;
type Props = { params: Promise<{ page: string[] }> };
export function generateStaticParams() {
  return pageIds.filter((p) => p !== "home").map((p) => ({ page: paths[p].slice(1).split("/") }));
}
async function resolve({ params }: Props) {
  const { page } = await params;
  return pageIds.find((id) => paths[id] === "/" + page.join("/")) ?? notFound();
}
export async function generateMetadata(props: Props) {
  return metadataFor("en", await resolve(props));
}
export default async function Page(props: Props) {
  return <SitePage locale="en" page={await resolve(props)} />;
}
