import { ProductImage } from "./product-image";
import Link from "next/link";
import { groupTitles, members, taxonomy, type Group, type Product } from "../data/catalog";

export function ProductGrid({items, keyword, variantName}: {items: Product[]; keyword?: string; variantName?: string}) {
  function destination(p: Product) {
    const match = p.variants.find(v => v.id === keyword || v.inventoryKey === keyword?.toUpperCase())
      ?? p.variants.find(v => v.name && (v.name === variantName || v.name.toLowerCase() === keyword?.toLowerCase()));
    return "/products/" + p.slug + (match ? "#variant-" + match.id : "");
  }
  return <div className="product-grid">{items.map((p) => <article className="product" key={p.id}>
    <Link href={destination(p)}>
      <div className="picture"><ProductImage src={p.images[0]} name={p.name} sizes="(max-width: 600px) 50vw, (max-width: 950px) 33vw, 25vw" /></div>
      <div className="product-copy">
        <p className="eyebrow">{taxonomy.collections.find(({slug}) => p.collections.includes(slug))?.title ?? "SunLand Hobby"}</p>
        <h3>{p.name}</h3>
        <span className="text-link">Xem chi tiết <span className="arrow" aria-hidden="true"/></span>
      </div>
    </Link>
  </article>)}</div>;
}

export function TermGrid({group}: {group: Group}) {
  return <div className="term-grid">{taxonomy[group].map(({slug, title}) => {
    const items = members(group, slug);
    if (!items.length) return null;
    return <Link className="term" key={slug} href={`/${group}/${slug}`}>
      <div className="term-image"><ProductImage src={items.find((p) => p.images[0]?.startsWith("/"))?.images[0] ?? items.find((p) => p.images.length)?.images[0]} name="" sizes="(max-width: 600px) 50vw, 25vw"/></div>
      <div><span>{groupTitles[group]}</span><h3>{title}</h3></div><span className="arrow" aria-hidden="true"/>
    </Link>;
  })}</div>;
}

export function Breadcrumb({label, href, current}: {label: string; href: string; current?: string}) {
  return <nav className="breadcrumb" aria-label="Đường dẫn"><Link href="/">Trang chủ</Link><span>/</span>
    {current ? <><Link href={href}>{label}</Link><span>/</span><span aria-current="page">{current}</span></> : <span aria-current="page">{label}</span>}
  </nav>;
}
