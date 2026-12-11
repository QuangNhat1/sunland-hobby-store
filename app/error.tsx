"use client";
export default function ErrorPage({reset}: {reset: () => void}) {
  return <div className="wrap inner"><h1>Không thể tải trang</h1><button className="button" onClick={reset}>Thử lại</button></div>;
}
