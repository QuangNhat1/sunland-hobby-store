import type { Metadata } from "next";
import { Catalog, type Query } from "./catalog";

export const metadata: Metadata = {title: "Tất cả sản phẩm", alternates: {canonical: "/products"}};
export default function Listing({searchParams}: {searchParams: Promise<Query>}) {
  return <Catalog searchParams={searchParams}/>;
}
