import Image from "next/image";
import Link from "next/link";
import { ProductGrid, TermGrid } from "./components";
import { findById, rexSite } from "../data/catalog";

const selections = ["58119484192", "45622577940", "43134825327", "44181533276"].flatMap((id) => {
  const item = findById(id);
  return item ? [item] : [];
});

export default function Home() {
  return <>
    <section className="hero" aria-labelledby="hero-title">
      <picture>
        <source media="(max-width: 690px)" srcSet="/media/rex-hero-mobile.webp"/>
        <img src="/media/rex-hero.webp" alt="" width={1320} height={1191} fetchPriority="high" className="hero-art"/>
      </picture>
      <div className="hero-shade"/>
      <div className="hero-content">
        <p className="eyebrow"><span className="gold-line"/> SUNLAND HOBBY STORE</p>
        <h1 id="hero-title">THẾ GIỚI<br/> <em>MÔ HÌNH SƯU TẦM</em></h1>
        <p>Từ robot biến hình đến những nhân vật biểu tượng. Khám phá các dòng mô hình đang có trong catalog SunLand Hobby.</p>
        <div className="actions"><Link className="button" href="/products">Khám phá sản phẩm <span className="arrow" aria-hidden="true"/></Link>
          <Link className="button outline" href="/collections/rex-kaiser">Bộ sưu tập Rex Kaiser</Link></div>
      </div>
    </section>
    <section className="section wrap"><div className="section-heading"><h2>Sản phẩm nổi bật</h2><Link className="text-link" href="/products">Tất cả sản phẩm <span className="arrow" aria-hidden="true"/></Link></div><ProductGrid items={selections}/></section>
    <section className="section wrap"><div className="section-heading"><h2>Khám phá bộ sưu tập</h2><Link className="text-link" href="/collections">Tất cả bộ sưu tập <span className="arrow" aria-hidden="true"/></Link></div><TermGrid group="collections"/></section>
    <section className="section wrap"><div className="section-heading"><h2>Thương hiệu</h2><Link className="text-link" href="/brands">Tất cả thương hiệu <span className="arrow" aria-hidden="true"/></Link></div><TermGrid group="brands"/></section>
    <section className="feature wrap section"><div><h2>Rex Kaiser</h2><p>Khám phá các phiên bản Original và Black Edition cùng đội hình Dinoid Warriors.</p><a className="button outline" href={rexSite}>Xem showroom Rex Kaiser <span className="arrow" aria-hidden="true"/></a></div>
      <Image src="/media/rex-hero.webp" width={750} height={400} sizes="(max-width: 800px) 100vw, 50vw" alt="Rex Kaiser Black Edition"/></section>
    <section className="section wrap"><div className="section-heading"><h2>Danh mục</h2><Link href="/categories" className="text-link">Tất cả danh mục <span className="arrow" aria-hidden="true"/></Link></div><TermGrid group="categories"/></section>
  </>;
}
