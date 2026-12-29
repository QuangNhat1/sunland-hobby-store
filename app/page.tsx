import Link from "next/link";
import { HeroCarousel, type HeroSlide } from "./hero-carousel";
import { ProductGrid, TermGrid } from "./components";
import { findById, products, rexSite } from "../data/catalog";

const selections = ["58119484192", "45622577940", "43134825327", "44181533276"].flatMap((id) => {
  const item = findById(id);
  return item ? [item] : [];
});

const slides: HeroSlide[] = [
  {
    eyebrow: "BỘ SƯU TẬP ĐẶC TRƯNG",
    title: "THẾ GIỚI",
    accent: "MÔ HÌNH SƯU TẦM",
    description: "Từ robot biến hình đến những nhân vật biểu tượng. Khám phá không gian trưng bày dành cho người đam mê mô hình.",
    image: "/media/rex-hero.webp",
    imageAlt: "Bộ sưu tập robot Rex Kaiser",
    href: "/collections/rex-kaiser",
    cta: "Khám phá Rex Kaiser",
  },
  {
    eyebrow: "TRANSFORMERS COLLECTION",
    title: "HUYỀN THOẠI",
    accent: "ROBOT BIẾN HÌNH",
    description: "Khám phá các mẫu Transformers từ Blokees, Trumpeter và những dòng mô hình được yêu thích.",
    image: "/media/45622577940-anh-bia.jpg",
    imageAlt: "Blokees Optimus Prime CC26",
    href: "/collections/transformers",
    cta: "Khám phá Transformers",
  },
  {
    eyebrow: "COLLECTIBLE FIGURES",
    title: "NHÂN VẬT",
    accent: "BẠN YÊU THÍCH",
    description: "Những nhân vật biểu tượng từ điện ảnh và văn hóa đại chúng, được tuyển chọn cho bộ sưu tập của bạn.",
    image: "/media/43134825327-anh-bia.jpg",
    imageAlt: "ZD Toys Deadpool và Wolverine",
    href: "/products",
    cta: "Xem bộ sưu tập",
  },
];

const quickLinks = [
  { title: "Robot biến hình", detail: "Transformers & hơn thế", href: "/categories/robot-bien-hinh", number: "01" },
  { title: "Robot hợp thể", detail: "Những cỗ máy ấn tượng", href: "/categories/robot-hop-the", number: "02" },
  { title: "Model Kits", detail: "Lắp ráp và trưng bày", href: "/categories/model-kits", number: "03" },
  { title: "Collectible Figures", detail: "Nhân vật sưu tầm", href: "/categories/figures", number: "04" },
];

const newArrivals = products.slice(0, 4);

export default function Home() {
  return <>
    <HeroCarousel slides={slides} />

    <section className="showroom-intro wrap" aria-label="Khám phá showroom">
      <div className="showroom-intro__heading">
        <p className="eyebrow"><span className="gold-line" /> KHÔNG GIAN SƯU TẦM</p>
        <h2>Mỗi mô hình, <em>một câu chuyện.</em></h2>
      </div>
      <p>Khám phá catalog SunLand Hobby theo dòng sản phẩm, thương hiệu và bộ sưu tập. Chọn mẫu bạn yêu thích và xem thông tin chi tiết.</p>
    </section>

    <section className="quick-categories wrap" aria-label="Danh mục nổi bật">
      {quickLinks.map((item) => <Link href={item.href} className="quick-category" key={item.number}>
        <span className="quick-category__number">{item.number}</span>
        <span className="quick-category__copy"><strong>{item.title}</strong><small>{item.detail}</small></span>
        <span className="quick-category__arrow" aria-hidden="true">↗</span>
      </Link>)}
    </section>

    <section className="section wrap">
      <div className="section-heading"><div><p className="eyebrow">ĐƯỢC TUYỂN CHỌN</p><h2>Sản phẩm nổi bật</h2></div><Link className="text-link" href="/products">Tất cả sản phẩm <span className="arrow" aria-hidden="true"/></Link></div>
      <ProductGrid items={selections}/>
    </section>

    <section className="showroom-collection">
      <div className="section wrap">
        <div className="section-heading"><div><p className="eyebrow">EXPLORE COLLECTIONS</p><h2>Khám phá bộ sưu tập</h2></div><Link className="text-link" href="/collections">Tất cả bộ sưu tập <span className="arrow" aria-hidden="true"/></Link></div>
        <TermGrid group="collections"/>
      </div>
    </section>

    <section className="section wrap">
      <div className="section-heading"><div><p className="eyebrow">LATEST IN SHOWROOM</p><h2>Sản phẩm mới</h2></div><Link className="text-link" href="/new-arrivals">Xem tất cả <span className="arrow" aria-hidden="true"/></Link></div>
      <ProductGrid items={newArrivals}/>
    </section>

    <section className="brand-showcase wrap section">
      <div className="brand-showcase__copy">
        <p className="eyebrow"><span className="gold-line" /> SHOWROOM ĐẶC BIỆT</p>
        <h2>Rex Kaiser</h2>
        <p>Khám phá các phiên bản Original và Black Edition cùng đội hình Dinoid Warriors trong không gian trưng bày riêng.</p>
        <a className="button outline" href={rexSite}>Tham quan showroom Rex Kaiser <span className="arrow" aria-hidden="true"/></a>
      </div>
      <div className="brand-showcase__image"><img src="/media/rex-hero.webp" alt="Bộ sưu tập Rex Kaiser" loading="lazy"/></div>
    </section>

    <section className="section wrap">
      <div className="section-heading"><div><p className="eyebrow">BRANDS AT SUNLAND</p><h2>Thương hiệu</h2></div><Link className="text-link" href="/brands">Tất cả thương hiệu <span className="arrow" aria-hidden="true"/></Link></div>
      <TermGrid group="brands"/>
    </section>
  </>;
}
