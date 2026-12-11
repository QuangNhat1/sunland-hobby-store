import { expect, test } from "@playwright/test";

test.beforeEach(async ({page}) => {
  // Cloud egress blocks the Shopee image host. Exercise the fallback locally.
  await page.route("https://cf.shopee.vn/**", (route) => route.abort());
});

test("search, open a product, change gallery photo and inspect Shopee destination", async ({page}) => {
  await page.goto("/search");
  await page.getByRole("searchbox", {name: "Từ khóa"}).fill("rex kaiser deluxe");
  await page.getByRole("button", {name: "Tìm kiếm"}).click();
  await expect(page).toHaveURL(/q=rex\+kaiser\+deluxe/);
  await page.locator(".product a").filter({hasText: "Miniforce Rex Kaiser Deluxe Black Edition"}).click();
  await expect(page.getByRole("heading", {level: 1})).toHaveText("Miniforce Rex Kaiser Deluxe Black Edition");
  const second = page.getByRole("button", {name: "Xem ảnh 2", exact: true});
  await second.click();
  await expect(second).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("link", {name: "Xem trên Shopee"})).toHaveAttribute("href", "https://shopee.vn/product/120302560/58119484192");
});

test("catalog pagination, filters, empty results and unknown routes", async ({page}) => {
  const response = await page.goto("/products");
  expect(response?.status()).toBe(200);
  await expect(page.locator(".product")).toHaveCount(12);
  await page.getByRole("link", {name: "Trang sau"}).click();
  await expect(page).toHaveURL(/page=2/);
  await page.getByLabel("Thương hiệu", {exact: true}).selectOption("blokees");
  await page.getByRole("button", {name: "Lọc sản phẩm"}).click();
  await expect(page).toHaveURL(/brands=blokees/);
  await expect(page.locator(".product").first()).toBeVisible();
  await page.getByRole("searchbox").fill("xyz-no-results");
  await page.getByRole("button", {name: "Lọc sản phẩm"}).click();
  await expect(page.getByText("0 sản phẩm")).toBeVisible();
  const missing = await page.goto("/products/missing-item");
  expect(missing?.status()).toBe(404);
});

for (const width of [360, 390, 430, 768, 1024, 1440, 1920]) {
  test(`homepage and catalog fit at ${width}px`, async ({page}) => {
    await page.setViewportSize({width, height: 900});
    await page.goto("/");
    await expect(page.getByRole("heading", {level: 1})).toBeVisible();
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    if (width < 990) {
      await page.getByText("Menu", {exact: true}).click();
      await page.getByRole("navigation", {name: "Điều hướng di động"}).getByRole("link", {name: "Sản phẩm", exact: true}).click();
    } else {
      await page.getByRole("navigation", {name: "Điều hướng chính"}).getByRole("link", {name: "Sản phẩm", exact: true}).click();
    }
    await expect(page.getByRole("heading", {level: 1})).toHaveText("Tất cả sản phẩm");
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
  });
}
