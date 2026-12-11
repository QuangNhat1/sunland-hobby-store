# SunLand Hobby Store

Showroom và catalog mô hình của SunLand Hobby. Khách có thể duyệt theo thương hiệu, bộ sưu tập hoặc danh mục, sau đó mở trang sản phẩm Shopee để giao dịch.

## Phát triển

Dùng Node.js 24, npm đi kèm, và Python 3 nếu cần nhập lại dữ liệu.

```sh
npm ci
npm run dev -- --hostname 0.0.0.0 --port 3000
```

```sh
npm run build
npm run typecheck
npx playwright install chromium
npm test
```

Trên Codex Cloud có thể dùng `CHROMIUM_PATH=/usr/bin/chromium npm test` sau khi build. Playwright tự chạy production server cổng 3000.

## Dữ liệu

```sh
python3 scripts/import_shopee.py '/path/basic.xlsx' '/path/sales.xlsx'
python3 scripts/enrich_catalog.py '/path/to/rex-kaiser-checkout'
```

Chạy các lệnh từ thư mục gốc. Xem [mô hình dữ liệu](docs/DATA_MODEL.md), [nguồn tài nguyên](docs/SOURCE_ASSETS.md), [kiểm thử](docs/TESTING.md) và [triển khai](docs/DEPLOYMENT.md).
