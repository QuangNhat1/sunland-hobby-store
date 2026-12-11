import Link from "next/link";
export default function NotFound() {
  return <div className="wrap inner"><h1>Không tìm thấy trang</h1><Link className="button" href="/products">Về danh sách sản phẩm</Link></div>;
}
