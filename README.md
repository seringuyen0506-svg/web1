# Đồ Của Dân Chơi

Website catalog sản phẩm với giao diện đẹp mắt và ngầu, khẩu hiệu "Chất chơi không chờ đợi". Khách hàng có thể xem thông tin chi tiết sản phẩm bao gồm hình ảnh, video, mô tả, giá cả và số lượng.

## Tính năng

### Frontend
- Trang chủ hiển thị danh sách sản phẩm dưới dạng card.
- Trang chi tiết sản phẩm với carousel hình ảnh và video (nếu có).

### Admin Panel
- Đường dẫn: `/admin`
- Tài khoản mặc định: `admin` / `seri123@`
- Quản lý sản phẩm: Thêm, xóa sản phẩm với upload hình ảnh (nhiều ảnh) và video.
- Sử dụng modal để thêm sản phẩm mới.

## Công nghệ
- Backend: Node.js, Express.js
- Template: EJS
- Database: LowDB (JSON file)
- Upload: Multer
- Auth: Express-session (simple)
- Styling: Bootstrap 5 + Custom CSS (gradient, neon effects)
- JS: Vanilla JS

## Cài đặt và Chạy

1. Clone repository:
   ```
   git clone <your-repo-url>
   cd do-cua-dan-choi
   ```

2. Cài đặt dependencies:
   ```
   npm install
   ```

3. Chạy server:
   ```
   npm start
   ```

4. Truy cập:
   - Frontend: http://localhost:3000
   - Admin: http://localhost:3000/admin

## Cấu trúc Thư mục
- `server.js`: Main server file
- `routes/`: Routes cho frontend và admin
- `views/`: EJS templates
- `public/`: Static assets (CSS, JS, uploads)
- `data/`: JSON database

## Upload Sản Phẩm
- Hình ảnh: Multiple files (images/*)
- Video: Single file (video/*)
- Files được lưu trong `public/uploads/`

## Deploy lên GitHub
- Push code lên repository GitHub.
- Để deploy production, sử dụng Heroku/Vercel với env vars cho session secret.

## Lưu ý
- Database là file JSON, phù hợp cho demo. Sử dụng MongoDB/PostgreSQL cho production.
- Auth đơn giản, không hash password (demo only).
- Thêm sản phẩm qua admin để test.

© 2023 Đồ Của Dân Chơi
