import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findProduct, products, taxonomy } from "../../../data/catalog";
import { Breadcrumb, ProductGrid } from "../../components";
import Gallery from "./gallery";
import Variants from "./variants";

type Props = {params: Promise<{slug: string}>};
export function generateStaticParams() {
  return products.map(({slug}) => ({slug}));
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const product = findProduct((await params).slug);
  if (!product) return {};
  const description = product.description.replace(/\s+/g, " ").slice(0, 155);
  const images = product.images.filter((src) => src.startsWith("https://") || process.env.SITE_URL).slice(0, 1);
  return {title: product.name, description, alternates: {canonical: `/products/${product.slug}`},
    openGraph: {title: product.name, description, images}};
}

export default async function Detail({params}: Props) {
  const product = findProduct((await params).slug);
  if (!product) notFound();
  const related = products.filter((p) => p.id !== product.id && p.collections.some((c) => product.collections.includes(c))).slice(0, 4);
  const schema = JSON.stringify({"@context": "https://schema.org", "@type": "Product", name: product.name,
    description: product.description, sku: product.sku || undefined,
    image: product.images.filter((src) => src.startsWith("https://") || process.env.SITE_URL)
      .map((src) => src.startsWith("https://") ? src : new URL(src, process.env.SITE_URL).href),
  }).replace(/</g, "\\u003c");
  return <div className="wrap inner"><Breadcrumb label="Sản phẩm" href="/products" current={product.name}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: schema}}/>
    <div className="detail">
      <Gallery key={product.id} images={product.images} name={product.name}/>
      <div><p className="eyebrow">Mã sản phẩm {product.id}</p><h1>{product.name}</h1>
        {product.sku && <p>SKU {product.sku}</p>}
        <div className="tags">{(["brands", "collections", "categories"] as const).flatMap((group) =>
          taxonomy[group].filter(({slug}) => product[group].includes(slug)).map(({slug, title}) =>
            <Link key={`${group}/${slug}`} href={`/${group}/${slug}`}>{title}</Link>))}</div>
        {product.variants.length > 0 && <Variants variants={product.variants}/>}
        <a className="button" href={product.shopee}>Xem trên Shopee <span className="arrow" aria-hidden="true"/></a>
        {product.description && <div className="description"><h2>Mô tả sản phẩm</h2><p>{product.description}</p></div>}
      </div>
    </div>
    {related.length > 0 && <section className="section"><h2>Sản phẩm liên quan</h2><ProductGrid items={related}/></section>}
  </div>;
}
