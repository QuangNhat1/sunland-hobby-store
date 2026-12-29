# SunLand Hobby · Catalog độc lập

Dùng Node 24. Từ thư mục gốc chạy `npm ci --prefix catalog`, `npm test --prefix catalog`, rồi `python3 -m http.server 8080 --directory catalog/dist`. Mở http://localhost:8080/. Ứng dụng Next.js ở gốc giữ nguyên.

## Cập nhật nội dung

- Sửa content/products.json. Sao chép một mục, đổi slug duy nhất, tên, phiên bản, mô tả và collection theo slug trong collections.json. Giữ slug ổn định khi sửa tên để tránh gãy liên kết.
- Đặt ảnh WebP trong assets. Trường image là tên tệp bỏ đuôi, viết thường, dùng dấu gạch ngang. Để trống nếu muốn dùng Coming.
- Sửa content/collections.json để thêm bộ sưu tập và banner. Màu dùng 6 ký tự hex sau dấu #. Thứ tự mảng là thứ tự hiển thị.
- Sửa content/shop.json để điền số Zalo công khai và tên Messenger. Không đưa khóa, dữ liệu cá nhân hoặc bảng xuất Shopee vào repo công khai.
- Kiểm tra SOURCES.txt, thông số, quyền dùng ảnh và dữ liệu mẫu trước khi ra mắt.

## Vercel

Tạo dự án riêng với Root Directory là catalog, preset Other. Dùng cấu hình vercel.json trong thư mục này. URL website bắt đầu từ /, không dùng đường dẫn con /catalog/. Không thay đổi root của dự án hiện tại.

Đặt SITE_URL là origin HTTPS chính thức, không có dấu / cuối. Nếu không đặt, build dùng VERCEL_PROJECT_PRODUCTION_URL khi có. Khi thiếu cả hai, build không tạo canonical và sitemap, đồng thời chặn lập chỉ mục. Preview Vercel có noindex. Sau triển khai kiểm tra /robots.txt, /sitemap.xml, canonical và các HTTP header. Các header trong vercel.json chỉ có hiệu lực khi host áp dụng cấu hình đó.
