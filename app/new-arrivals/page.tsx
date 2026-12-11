import Link from "next/link";
import { Breadcrumb } from "../components";

export const metadata = {title: "Sản phẩm mới", alternates: {canonical: "/new-arrivals"}};
export default function NewArrivals() {
  return <div className="wrap inner prose"><Breadcrumb label="Sản phẩm mới" href="/new-arrivals"/><h1>Sản phẩm mới</h1>
    <p>Chưa có ngày đăng hoặc ngày phát hành được xác nhận trong catalog.</p><Link className="button" href="/products">Xem tất cả sản phẩm <span className="arrow" aria-hidden="true"/></Link></div>;
}
