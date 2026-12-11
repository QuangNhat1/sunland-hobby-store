# Kiến trúc

- Next.js App Router và TypeScript cho route, metadata và render phía máy chủ.
- Catalog hiển thị danh sách theo query string. Form GET giữ URL có thể chia sẻ và hoạt động với điều hướng trình duyệt.
- Chi tiết và trang nhóm được dựng trước từ dữ liệu. Gallery dùng state phía client để đổi ảnh.
- `data/catalog.ts` cung cấp dữ liệu sản phẩm và quan hệ nhóm cho các route. CMS hoặc database có thể triển khai phía sau lớp này.
- `app/components.tsx` chứa thẻ sản phẩm, lưới nhóm, ảnh và breadcrumb dùng chung.
