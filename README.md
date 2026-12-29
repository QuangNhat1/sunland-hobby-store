# SunLand Hobby Store

Showroom chỉ hỗ trợ tra cứu và tư vấn. Chọn phiên bản, sao chép lời nhắn rồi tự gửi qua Messenger. Website không ghi nhận đơn hàng hay lưu lời nhắn. Danh mục chính dùng dữ liệu nhập trong data/. Thư mục catalog/ là bản minh họa độc lập.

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
