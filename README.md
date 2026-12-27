# Kết nối thủ thư đón chào 2027

Landing page chương trình trực tuyến "Giải pháp triển khai nguồn tài nguyên giáo dục mở tại Đại học Huế", 14h00 – 16h30 ngày 28/12/2026.

Trang tĩnh, không cần build. Vercel tự cập nhật mỗi khi nhánh `main` thay đổi.

- `index.html`: toàn bộ nội dung. Thời gian đếm ngược và Google Form nằm ở khối `CẤU HÌNH` cuối tệp; link Google Meet tìm theo `meet.google.com`.
- `assets/`: logo, ảnh diễn giả, ảnh xem trước khi chia sẻ link.

Người đăng ký điền và gửi ngay trên trang. `api/dang-ky.js` chuyển dữ liệu vào Google Form, không lưu lại. Nếu Google không nhận, trang mời họ gửi qua Google Form đã điền sẵn. Khi sửa câu hỏi trong Google Form, cần cập nhật mã `ENTRY` ở cả hai tệp.

Trang chính: https://ket-noi-thu-thu-2027.vercel.app/
