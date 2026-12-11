import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb, ProductGrid } from "../../components";
import { groupTitles, isGroup, members, taxonomy, rexSite } from "../../../data/catalog";

type Props = {params: Promise<{group: string; slug: string}>};
export function generateStaticParams() {
  return Object.keys(taxonomy).filter(isGroup).flatMap((group) =>
    taxonomy[group].filter(({slug}) => members(group, slug).length).map(({slug}) => ({group, slug})));
}
export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {group, slug} = await params;
  if (!isGroup(group)) return {};
  const term = taxonomy[group].find((item) => item.slug === slug);
  return term ? {title: term.title, alternates: {canonical: `/${group}/${slug}`}} : {};
}
export default async function GroupDetail({params}: Props) {
  const {group, slug} = await params;
  if (!isGroup(group)) notFound();
  const term = taxonomy[group].find((item) => item.slug === slug);
  const items = members(group, slug);
  if (!term || !items.length) notFound();
  return <div className="wrap inner"><Breadcrumb label={groupTitles[group]} href={`/${group}`} current={term.title}/>
    <h1>{term.title}</h1>{slug === "rex-kaiser" && <a className="button outline" href={rexSite}>Showroom Rex Kaiser <span className="arrow" aria-hidden="true"/></a>}
    <p className="result-count">{items.length} sản phẩm</p><ProductGrid items={items}/>
  </div>;
}
