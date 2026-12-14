import { notFound } from "next/navigation";
import { SitePage, metadataFor } from "@/components/pages";
import { concepts, paths } from "@/lib/home/locales";
export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return concepts.map((id) => ({ slug: paths[id].split("/")[2] }));
}
async function resolve({ params }: Props) {
  const { slug } = await params;
  return concepts.find((id) => paths[id] === "/industries/" + slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  return metadataFor("nl", await resolve(props));
}
export default async function Page(props: Props) {
  return <SitePage locale="nl" page={await resolve(props)} />;
}
