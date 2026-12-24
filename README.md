# Gym Nearby
Khung ứng dụng Next.js để khám phá phòng gym xung quanh.
## Tình trạng
Danh sách hiện dùng dữ liệu minh họa. Chưa có tìm kiếm, bản đồ, vị trí hoặc dữ liệu phòng gym thực tế.
## Cấu trúc
`app/page.js`: trang chính. `app/page.module.css`: giao diện.
`app/components/`: thành phần giao diện. `app/data/`: dữ liệu mẫu.
`public/`: tài nguyên tĩnh. `app/layout.js`: bố cục chung.
## Chạy cục bộ
Cài các phụ thuộc bằng `npm install`, rồi chạy `npm run dev` và mở http://localhost:3000.
## Bước tiếp theo
Chọn nguồn dữ liệu phòng gym và bản đồ; thêm tìm kiếm theo vị trí, xử lý quyền vị trí và trạng thái tải/lỗi.