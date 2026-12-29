import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/be-vietnam-pro/400.css";
import "@fontsource/be-vietnam-pro/600.css";
import "./styles.css";
import { facebook, messenger } from "../data/catalog";

export const metadata: Metadata = {
  ...(process.env.SITE_URL ? {metadataBase: new URL(process.env.SITE_URL)} : {}),
  title: {default: "SunLand Hobby Store | Showroom mô hình sưu tầm", template: "%s | SunLand Hobby"},
  description: "Khám phá mô hình sưu tầm, robot biến hình và những bộ sưu tập nổi bật từ SunLand Hobby.",
  openGraph: {type: "website", locale: "vi_VN", siteName: "SunLand Hobby"},
};

const links = [
  ["/", "Trang chủ"], ["/products", "Sản phẩm"], ["/brands", "Thương hiệu"],
  ["/collections", "Bộ sưu tập"], ["/new-arrivals", "Sản phẩm mới"], ["/about", "Giới thiệu"],
];

export default function Layout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="vi"><body>
    <a className="skip" href="#main">Đến nội dung chính</a>
    <header className="header">
      <Link href="/" className="logo" aria-label="SunLand Hobby — Trang chủ"><Image src="/media/wordmark.webp" width={142} height={46} alt="SunLand Hobby"/></Link>
      <nav className="desktop-nav" aria-label="Điều hướng chính">{links.map(([url, label]) => <Link key={url} href={url}>{label}</Link>)}</nav>
      <div className="header-actions"><Link className="search-link" href="/search" aria-label="Tìm kiếm"><svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></svg></Link>
      <a className="button small outline shop-link" href={messenger}>Tư vấn <span className="arrow" aria-hidden="true"/></a>
      <details className="mobile-nav"><summary>Menu</summary><nav aria-label="Điều hướng di động">{links.map(([url, label]) => <a key={url} href={url}>{label}</a>)}<a href={messenger}>Tư vấn <span className="arrow" aria-hidden="true"/></a></nav></details></div>
    </header>
    <main id="main">{children}</main>
    <footer className="footer"><div><Link className="footer-name" href="/">SUNLAND HOBBY</Link><p>Mô hình, robot biến hình và sản phẩm sưu tầm.</p></div><nav aria-label="Liên kết cuối trang">
      <Link href="/categories">Danh mục</Link><Link href="/contact">Liên hệ</Link><Link href="/policies">Chính sách</Link><a href={messenger}>Tư vấn <span className="arrow" aria-hidden="true"/></a><a href={facebook}>Facebook <span className="arrow" aria-hidden="true"/></a>
    </nav></footer>
  </body></html>;
}
