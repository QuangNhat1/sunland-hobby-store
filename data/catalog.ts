import source from "./products.json";
import media from "./media.json";

export const messenger = "https://m.me/sunlandhobby";
export const facebook = "https://www.facebook.com/sunlandhobby";
export const rexSite = "https://sunlandhobby-rexkaiser.vercel.app/";

type Term = { slug: string; title: string; matches: RegExp };
const terms = (values: [string, string, RegExp][]): Term[] =>
  values.map(([slug, title, matches]) => ({slug, title, matches}));
export const taxonomy = {
  brands: terms([
    ["blokees", "Blokees", /blokees/i],
    ["zd-toys", "ZD Toys", /zd toys/i],
    ["trumpeter", "Trumpeter", /trumpeter/i],
    ["gong", "GONG", /gong/i],
    ["coolplay", "CoolPlay", /coolplay/i],
    ["pop-mart", "POP MART", /pop mart/i],
  ]),
  collections: terms([
    ["rex-kaiser", "Rex Kaiser", /rex kaiser/i],
    ["dino-emperor", "Dino Emperor", /dino emperor/i],
    ["transformers", "Transformers", /transformers/i],
    ["marvel", "Marvel", /marvel/i],
    ["naruto", "Naruto", /naruto/i],
    ["disney-pixar", "Disney & Pixar", /disney|buzz lightyear/i],
  ]),
  categories: terms([
    ["robot-bien-hinh", "Robot biến hình", /biến hình/i],
    ["robot-hop-the", "Robot hợp thể", /hợp thể/i],
    ["model-kits", "Model Kits", /lắp ráp|model kit/i],
    ["figures", "Collectible Figures", /figure|naruto hỏa kỹ/i],
  ]),
};
export type Group = keyof typeof taxonomy;
export const groupTitles: Record<Group, string> = {
  brands: "Thương hiệu", collections: "Bộ sưu tập", categories: "Danh mục",
};
export function isGroup(value: string): value is Group {
  return Object.hasOwn(groupTitles, value);
}
const byId: Record<string, {name: string; sku: string; images: string[]}> = media;
// Keep source SKUs intact. Local keys only fill gaps in the export.
const stockKeys = new Set<string>();
function stockKey(raw: string, fallback: string) {
  const key = raw.trim().toUpperCase() || fallback;
  if (stockKeys.has(key)) throw new Error("Duplicate SKU: " + key);
  stockKeys.add(key);
  return key;
}

export const products = source.map((item) => {
  const asset = byId[item.id];
  const name = asset?.name || item.name.replace(/^(?:\[[^\]]+\]|\(SẴN HÀNG\))\s*/i, "");
  const sku = (item.sku || asset?.sku || "").trim();
  const inventoryKey = stockKey(sku, "LOCAL-P-" + item.id);
  const variants = item.variants.map(v => ({
    ...v, inventoryKey: stockKey(v.sku, "LOCAL-V-" + item.id + "-" + v.id),
  }));
  const text = `${name} ${item.name}`;
  return {
    ...item, name, sku, inventoryKey, variants, images: asset?.images ?? [],
    franchise: [/miniforce/i, /transformers/i, /marvel/i, /naruto/i, /disney/i].findIndex((rule) => rule.test(text)),
    brands: taxonomy.brands.filter(({matches}) => matches.test(text)).map(({slug}) => slug),
    collections: taxonomy.collections.filter(({matches}) => matches.test(text)).map(({slug}) => slug),
    categories: taxonomy.categories.filter(({matches}) => matches.test(text)).map(({slug}) => slug),
  };
});

export type Product = (typeof products)[number];
export const findProduct = (slug: string) => products.find((item) => item.slug === slug);
export const findById = (id: string) => products.find((item) => item.id === id);
export const members = (group: Group, slug: string) => products.filter((item) => item[group].includes(slug));
export function normalize(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").replaceAll("đ", "d");
}
