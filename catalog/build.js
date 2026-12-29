import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  cpSync,
  existsSync,
  rmSync,
} from "node:fs";
import assert from "node:assert/strict";
const read = (f) => readFileSync(f, "utf8");
const json = (f) => JSON.parse(read("content/" + f + ".json"));
const shop = json("shop"),
  groups = json("collections"),
  products = json("products");
const base =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : "");
if (base)
  assert(/^https:\/\/[a-z0-9.-]+$/.test(base) && new URL(base).origin === base);
assert(/^[\w.]+$/.test(shop.messenger) && /^(\d{9,15})?$/.test(shop.zalo));
const safe = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const slug = (s) => typeof s === "string" && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(s);
for (const list of [groups, products]) {
  assert.equal(new Set(list.map((p) => p.slug)).size, list.length);
  for (const p of list) {
    assert(slug(p.slug) && (!p.image || slug(p.image)));
    for (const key of [
      "name",
      "line",
      "description",
      ...(list === groups ? ["brand"] : []),
    ]) {
      assert(typeof p[key] === "string" && p[key].trim(), p.slug + " " + key);
      p[key] = safe(p[key]);
    }
  }
}
for (const g of groups) assert(slug(g.tile) && /^#[a-f0-9]{6}$/i.test(g.color));
const group = (p) => groups.find((g) => g.slug === p.collection);
products.forEach((p) => assert(group(p), p.slug));
const photo = (id) =>
  id && existsSync("assets/" + id + ".webp")
    ? "/assets/" + id + ".webp"
    : "/assets/coming.svg";
const path = (g) => "/bo-suu-tap/" + g.slug + "/";
const layout = read("layout.html"),
  urls = [];
rmSync("dist", { recursive: true, force: true });
cpSync("assets", "dist/assets", { recursive: true });
writeFileSync(
  "dist/assets/themes.css",
  groups
    .map((g) => ".theme-" + g.slug + "{--color:" + g.color + "}")
    .join("\n"),
);
function page(
  url,
  title,
  description,
  body,
  image = "/assets/sunland-wordmark.png",
) {
  urls.push(url);
  const head = `<title>${title} | SunLand Hobby</title>
 <meta name="description" content="${description}">
 <meta property="og:title" content="${title} | SunLand Hobby">
 <meta property="og:description" content="${description}">
 <meta property="og:image" content="${base + image}">
 <meta property="og:type" content="website">
 <meta property="og:locale" content="vi_VN">
 <link rel="stylesheet" href="/assets/themes.css">
 ${base ? '<link rel="canonical" href="' + base + url + '"><meta property="og:url" content="' + base + url + '">' : ""}
 ${!base || process.env.VERCEL_ENV === "preview" ? '<meta name="robots" content="noindex">' : ""}`;
  mkdirSync("dist" + url, { recursive: true });
  writeFileSync(
    "dist" + url + "index.html",
    layout.replace(/{{(\w+)}}/g, (_, key) => ({ head, body, ...shop })[key]),
  );
}
const tiles = groups
  .map(
    (g) =>
      `<a class="tile ${g.image || ""} theme-${g.slug}" href="${path(g)}"><small>${g.brand}</small><strong>${g.name}</strong><span>Khám phá ↗</span><img src="${photo(g.tile)}" alt=""></a>`,
  )
  .join("");
function hero(g, home = false) {
  const rex = g.slug === "rex-kaiser";
  return `<div class="hero ${g.image || ""} theme-${g.slug}" ${home && g !== groups[0] ? "hidden" : ""}>
 <img class="art" src="${photo(g.image)}" alt=""><div><div class="tag">${g.brand} / ${g.line}</div>
 ${home ? "<h2>" + g.name + "</h2>" : "<h1>" + g.name + "</h1>"}<p>${g.description}</p>
 <a class="btn" href="${home ? path(g) : rex ? "https://sunlandhobby-rexkaiser.vercel.app/" : "#list"}">${home ? "Khám phá bộ sưu tập" : rex ? "Khám phá hợp thể D9" : "Xem các mẫu"} →</a></div>
 ${home ? `<div class="controls"><b>${groups.indexOf(g) + 1} / ${groups.length}</b><span></span><button aria-label="Trước">←</button><button aria-label="Sau">→</button></div>` : ""}</div>`;
}
function grid(items) {
  return (
    '<div class="grid">' +
    items
      .map(
        (p) =>
          `<a class="card" data-group="${p.collection}" data-series="${group(p).name}" href="/san-pham/${p.slug}/"><img loading="lazy" src="${photo(p.image)}" alt="${p.name}"><small>${group(p).brand}</small><b>${p.name}</b>${p.line}</a>`,
      )
      .join("") +
    "</div>"
  );
}
const block = (title, items) =>
  `<section id="list"><div class="row"><h2>${title}</h2><a href="/san-pham/">Tất cả sản phẩm →</a></div>${grid(items)}</section>`;
const intro =
  "Khám phá mô hình lắp ráp Blokees, giáp Iron Man của ZD Toys và robot hợp thể MINIFORCE phiên bản Trung Quốc tại SunLand Hobby.";
page(
  "/",
  "Đồ chơi và mô hình sưu tầm",
  intro,
  '<h1 class="sr">SunLand Hobby · Đồ chơi và mô hình sưu tầm</h1>' +
    groups.map((g) => hero(g, true)).join("") +
    '<section><h2>Bộ sưu tập</h2><div class="tiles">' +
    tiles +
    "</div></section>" +
    block("Sản phẩm nổi bật", products.slice(0, 8)),
  photo(groups[0].image),
);
page(
  "/bo-suu-tap/",
  "Bộ sưu tập",
  intro,
  '<section><h1>Bộ sưu tập</h1><div class="tiles">' +
    tiles +
    "</div></section>" +
    block("Mô hình nổi bật", products.slice(0, 4)),
);
page(
  "/gioi-thieu/",
  "Giới thiệu",
  intro,
  `<section class="detail"><img src="/assets/sunland-wordmark.png" alt="SunLand Hobby"><div><h1>SunLand Hobby</h1><p>${intro}</p><a class="btn" href="https://m.me/${shop.messenger}">Tư vấn qua Messenger ↗</a></div></section>`,
);
page(
  "/san-pham/",
  "Tất cả sản phẩm",
  "Tra cứu mô hình theo tên, nhân vật và thương hiệu tại SunLand Hobby.",
  `<section><h1>Tất cả sản phẩm</h1><div class="row"><input type="search" id="q" aria-label="Tìm kiếm" placeholder="Tìm sản phẩm, nhân vật…"><select aria-label="Thương hiệu"><option value="">Tất cả thương hiệu</option>${groups.map((g) => '<option value="' + g.slug + '">' + g.brand + "</option>").join("")}</select><button id="reset">Đặt lại</button></div><p aria-live="polite" id="count"></p>${grid(products)}</section>`,
);
for (const g of groups)
  page(
    path(g),
    g.brand + " " + g.name,
    g.description,
    hero(g) +
      block(
        g.name,
        products.filter((p) => group(p) === g),
      ),
    photo(g.image),
  );
for (const p of products) {
  const g = group(p);
  page(
    "/san-pham/" + p.slug + "/",
    p.name + " – " + p.line,
    p.description,
    `<section><a href="/san-pham/">Sản phẩm</a> / <a href="${path(g)}">${g.name}</a><div class="detail"><img src="${photo(p.image)}" alt="${p.name}"><div><div class="tag">${g.brand}</div><h1>${p.name}</h1><b>${p.line}</b><p>${p.description}</p><a class="btn" href="${path(g)}">Xem bộ sưu tập →</a></div></div></section>` +
      block(
        "Cùng bộ sưu tập",
        products.filter((x) => group(x) === g && x !== p),
      ),
    photo(p.image),
  );
}
if (base)
  writeFileSync(
    "dist/sitemap.xml",
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      urls.map((u) => "<url><loc>" + base + u + "</loc></url>").join("") +
      "</urlset>",
  );
writeFileSync(
  "dist/robots.txt",
  "User-agent: *\n" +
    (base ? "Allow: /\nSitemap: " + base + "/sitemap.xml" : "Disallow: /"),
);
