# Kiểm thử

`npm run build` kiểm tra production build. `npm run typecheck` kiểm tra TypeScript. `npm test` chạy Playwright với Chromium.

Suite kiểm tra tìm kiếm, trang chi tiết, đổi ảnh, đích Shopee, lọc, phân trang và trạng thái rỗng. Các bài responsive kiểm tra điều hướng và tràn ngang của trang chủ và catalog ở 360, 390, 430, 768, 1024, 1440 và 1920 px.

Đích ngoài được kiểm tra theo URL sinh từ dữ liệu. Cần trình duyệt có quyền vào Shopee để xác nhận giao dịch và media CDN. Chỉ số Lighthouse phải được đo trên deployment có URL thật.
