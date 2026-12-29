# Kiểm thử

`npm run build` kiểm tra production build. `npm run typecheck` kiểm tra TypeScript. `npm test` chạy Playwright với Chromium.

Suite kiểm tra tìm kiếm, trang chi tiết, đổi ảnh, lời nhắn theo SKU, chặn API giao dịch, lọc, phân trang và trạng thái rỗng. Các bài responsive kiểm tra điều hướng và tràn ngang của trang chủ và catalog ở 360, 390, 430, 768, 1024, 1440 và 1920 px.

Đích ngoài được kiểm tra theo URL sinh từ dữ liệu. Cần xác minh tài khoản Messenger và ảnh CDN riêng. Không gửi tin trong bài kiểm tra. Chỉ số Lighthouse phải được đo trên deployment có URL thật.

## Kết quả kiểm tra trong Cloud

Lighthouse 13.8.0 trên trang chủ của bản production cục bộ, với `SITE_URL` trỏ tới server kiểm thử: Performance 94, Accessibility 100, Best Practices 96, SEO 100. LCP 2,1 giây và CLS 0,05. Bản đo này dùng cấu hình di động mặc định của Lighthouse.

Proxy Cloud trả 403 khi kết nối tới Shopee và CDN ảnh. Suite trình duyệt mô phỏng lỗi tải CDN để kiểm tra trang trong điều kiện egress hiện tại. Ảnh nội bộ vẫn được tải và thao tác đổi ảnh được kiểm tra với dữ liệu thật.
