import type { Metadata } from "next";
import { Catalog, type Query } from "../products/catalog";

export const metadata: Metadata = {title: "Tìm kiếm", robots: {index: false}};
export default function Search({searchParams}: {searchParams: Promise<Query>}) {
  return <Catalog searchParams={searchParams} search/>;
}
