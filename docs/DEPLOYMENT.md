# Triển khai

Vercel nhận diện Next.js từ `package.json`. Dùng Node.js 24, cài bằng `npm ci` và build bằng `npm run build`.

Khai báo `SITE_URL` là URL gốc đã xác nhận cho bản production. Route robots và sitemap dùng biến này. Builder và preview dùng cùng mã ứng dụng. Kiểm tra trang chủ, catalog, trang chi tiết, sitemap và robots sau khi nền tảng triển khai.

Run local bằng `npm run start -- --hostname 0.0.0.0 --port 3000` sau build.
