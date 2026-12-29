import Link from "next/link";
import { Breadcrumb, ProductGrid } from "../components";
import { products, normalize, taxonomy } from "../../data/catalog";

export type Query = Record<string, string | string[] | undefined>;

export async function Catalog({searchParams, search = false}: {searchParams: Promise<Query>; search?: boolean}) {
  const query = await searchParams;
  const get = (key: string) => {
    const value = query[key];
    return typeof value === "string" ? value : value?.[0] ?? "";
  };
  const keyword = get("q").trim().slice(0, 120);
  const variantNames = [...new Set(products.flatMap((item) => item.variants.map((variant) => variant.name)).filter(Boolean))].sort((a, b) => a.localeCompare(b, "vi"));
  const filtered = products.filter((item) =>
    normalize([item.name, item.inventoryKey, item.id, item.description, ...item.variants.flatMap((v) => [v.name, v.inventoryKey, v.id])].join(" ")).includes(normalize(keyword)) &&
    (["brands", "collections", "categories"] as const).every((group) => !get(group) || item[group].includes(get(group))) &&
    (!get("variant") || item.variants.some((variant) => variant.name === get("variant")))
  );
  if (get("sort") === "name") filtered.sort((a, b) => a.name.localeCompare(b.name, "vi"));
  const pageCount = Math.max(Math.ceil(filtered.length / 12), 1);
  const number = Number(get("page"));
  const page = Number.isInteger(number) ? Math.min(Math.max(number, 1), pageCount) : 1;
  const route = search ? "/search" : "/products";
  const href = (index: number) => {
    const params = new URLSearchParams();
    for (const name of ["q", "brands", "categories", "collections", "variant", "sort"]) {
      if (get(name)) params.set(name, get(name));
    }
    params.set("page", String(index));
    return `${route}?${params}`;
  };
  const title = search ? "Tìm kiếm" : "Tất cả sản phẩm";

  return <div className="wrap inner"><Breadcrumb label={title} href={route}/><h1>{title}</h1>
    <form className="filters" action={route}>
      <label className="filter-query">Từ khóa<input name="q" type="search" maxLength={120} placeholder="Tên, SKU hoặc từ khóa" defaultValue={keyword}/></label>
      {([["brands", "Thương hiệu"], ["categories", "Danh mục"], ["collections", "Bộ sưu tập"]] as const).map(([group, label]) =>
        <div className="filter-field" key={group}><label htmlFor={group}>{label}</label><select id={group} name={group} defaultValue={get(group)}><option value="">Tất cả</option>{taxonomy[group].map(({slug, title}) => <option value={slug} key={slug}>{title}</option>)}</select></div>)}
      <div className="filter-field"><label htmlFor="filter-variant">Phiên bản</label><select id="filter-variant" name="variant" defaultValue={get("variant")}><option value="">Tất cả</option>{variantNames.map((name) => <option key={name}>{name}</option>)}</select></div>
      <div className="filter-field"><label htmlFor="sort">Sắp xếp</label><select id="sort" name="sort" defaultValue={get("sort")}><option value="">Mặc định</option><option value="name">Tên A–Z</option></select></div>
      <button className="button" type="submit">{search ? "Tìm kiếm" : "Lọc sản phẩm"}</button><Link className="text-link" href={route}>Xóa bộ lọc</Link>
    </form>
    <p className="result-count">{filtered.length} sản phẩm{keyword ? ` cho “${keyword}”` : ""}</p>
    {filtered.length ? <ProductGrid keyword={keyword} variantName={get("variant")} items={filtered.slice((page - 1) * 12, page * 12)}/> : <p className="empty">Không tìm thấy sản phẩm phù hợp. Hãy thử từ khóa khác hoặc xóa bộ lọc.</p>}
    {pageCount > 1 && <nav className="pagination" aria-label="Phân trang">
      {page > 1 && <Link href={href(page - 1)}>← Trang trước</Link>}<span>Trang {page} / {pageCount}</span>{page < pageCount && <Link href={href(page + 1)}>Trang sau →</Link>}
    </nav>}
  </div>;
}
