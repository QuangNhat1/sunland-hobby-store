# Mô hình dữ liệu

- Một sản phẩm có ID Shopee, tên, slug, SKU nếu có, mô tả, liên kết Shopee và danh sách biến thể.
- Biến thể có ID, tên và SKU nếu có. Cặp mã sản phẩm và mã biến thể là khóa duy nhất.
- Quan hệ thương hiệu, dòng nhượng quyền, danh mục và bộ sưu tập được suy ra từ tên sản phẩm. Các nhóm công khai chỉ xuất hiện khi có sản phẩm tương ứng. Nhà sản xuất và ngày phát hành cần nguồn xác nhận riêng.
- Media ghi theo mã sản phẩm, gồm ảnh và tên rút gọn từ catalog tham chiếu. Bước nhập không suy đoán giá, tồn kho hoặc biến thể.
- Script nhập kiểm tra loại tệp, ID cửa hàng, ID trùng và ghi nhận các dòng bán hàng thiếu bản thông tin cơ bản. Bảng giá và tồn kho được loại khỏi JSON công khai.
