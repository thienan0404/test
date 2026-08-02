A25 HUB – DEMO THÔNG BÁO NGOÀI TAB

CÁCH KHUYẾN NGHỊ: DEPLOY LÊN RENDER, KHÔNG CẦN CÀI NODE TRÊN MÁY
- Xem file: DEPLOY_RENDER_KHONG_CAN_NODE.txt
- Render tự chạy npm install và npm start.
- Sau khi deploy, mở URL HTTPS của Render để cấp quyền Web Push.

CÁCH CHẠY LOCAL
- Chỉ dùng khi máy đã có Node.js.
- Windows: START_DEMO_WINDOWS.bat
- macOS/Linux: ./start-demo-mac-linux.sh

A25 HUB – DEMO WEB PUSH NGOÀI TAB

MỤC ĐÍCH
- Nhận thông báo hệ thống khi A25 Hub đang ở tab khác hoặc tab đã đóng.
- Bấm thông báo để mở lại A25 Hub.
- Máy chủ gửi thông báo sau 8 giây, nên việc đóng tab không làm hủy lịch gửi.

YÊU CẦU
- Máy tính có Node.js LTS.
- Dùng Google Chrome hoặc Microsoft Edge.
- Windows/macOS đang bật thông báo cho trình duyệt.

CÁCH CHẠY TRÊN WINDOWS
1. Giải nén thư mục.
2. Bấm đúp START_DEMO_WINDOWS.bat.
3. Lần đầu hệ thống tự chạy npm install.
4. Trình duyệt mở http://localhost:8080.
5. Bấm “Bật thông báo trên thiết bị này”.
6. Chọn “Cho phép”.
7. Bấm “Gửi thử sau 8 giây”.
8. Chuyển sang tab khác hoặc đóng tab A25 Hub.
9. Chờ thông báo hệ thống xuất hiện.

MAC/LINUX
- Mở Terminal trong thư mục.
- Chạy: ./start-demo-mac-linux.sh

LƯU Ý QUAN TRỌNG
- Âm thanh thông báo ngoài tab do Windows/macOS và Chrome/Edge quản lý.
- Web không thể bắt buộc phát một file âm thanh tùy chỉnh khi trang đã đóng.
- Demo lưu subscription trong bộ nhớ; khởi động lại server cần đăng ký lại.
- Khi triển khai thật, VAPID key phải được lưu cố định trong biến môi trường.
