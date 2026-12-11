import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Breadcrumb, TermGrid } from "../components";
import { facebook, groupTitles, isGroup, shop } from "../../data/catalog";

const pages: Record<string, {title: string; body: string}> = {
  about: {title: "Giới thiệu SunLand Hobby", body: "SunLand Hobby là cửa hàng mô hình, robot biến hình và nhân vật sưu tầm. Showroom giới thiệu các dòng sản phẩm để bạn khám phá, tìm kiếm và xem thông tin trước khi mua qua Shopee."},
  contact: {title: "Liên hệ", body: "Gửi câu hỏi về sản phẩm, phiên bản hoặc giao dịch qua trang Shopee hoặc Facebook của SunLand Hobby."},
  policies: {title: "Chính sách mua hàng", body: "Giao dịch được thực hiện trên Shopee. Xem điều khoản, phí vận chuyển và chính sách đổi trả áp dụng trực tiếp tại trang sản phẩm và bước thanh toán trên Shopee."},
};
type Props = {params: Promise<{group: string}>};
export function generateStaticParams() {
  return [...Object.keys(pages), ...Object.keys(groupTitles)].map((group) => ({group}));
}
export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {group} = await params;
  if (!isGroup(group) && !Object.hasOwn(pages, group)) return {};
  return {title: isGroup(group) ? groupTitles[group] : pages[group].title, alternates: {canonical: `/${group}`}};
}
export default async function GroupPage({params}: Props) {
  const {group} = await params;
  if (isGroup(group)) return <div className="wrap inner"><Breadcrumb label={groupTitles[group]} href={`/${group}`}/><h1>{groupTitles[group]}</h1><TermGrid group={group}/></div>;
  if (!Object.hasOwn(pages, group)) notFound();
  const page = pages[group];
  return <div className="wrap inner prose"><Breadcrumb label={page.title} href={`/${group}`}/><h1>{page.title}</h1><p>{page.body}</p>
    <div className="actions"><a className="button" href={shop}>SunLand Hobby trên Shopee <span className="arrow" aria-hidden="true"/></a>{group === "contact" && <a className="button outline" href={facebook}>Facebook <span className="arrow" aria-hidden="true"/></a>}</div></div>;
}
