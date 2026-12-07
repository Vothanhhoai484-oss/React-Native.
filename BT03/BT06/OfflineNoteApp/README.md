# OFFLINENOTEAPP – ỨNG DỤNG GHI CHÚ NGOẠI TUYẾN

## 1. Giới thiệu

OfflineNoteApp là ứng dụng ghi chú được xây dựng bằng React Native và Expo. Ứng dụng giúp người dùng tạo, chỉnh sửa, xóa, tìm kiếm và phân loại ghi chú. Dữ liệu được lưu trữ trên thiết bị bằng AsyncStorage, giúp người dùng có thể sử dụng ghi chú ngay cả khi không có kết nối Internet.

## 2. Công nghệ sử dụng

- React Native: Xây dựng giao diện ứng dụng.
- Expo Snack: Viết code và chạy thử ứng dụng.
- JavaScript: Xử lý chức năng.
- AsyncStorage: Lưu và khôi phục dữ liệu ghi chú.
- AppState: Theo dõi trạng thái hoạt động của ứng dụng.
- Expo Clipboard: Sao chép và dán nội dung.
- Keyboard: Điều khiển bàn phím.
- PanResponder: Xử lý thao tác vuốt.
- Alert: Hiển thị thông báo và xác nhận xóa.

## 3. Các chức năng chính

### 3.1. Quản lý ghi chú
- Thêm ghi chú mới.
- Chỉnh sửa tiêu đề và nội dung.
- Xóa ghi chú.
- Hiển thị danh sách ghi chú.

### 3.2. Tìm kiếm và phân loại
- Tìm kiếm ghi chú theo tiêu đề hoặc nội dung.
- Phân loại theo Cá nhân, Học tập, Công việc và Khác.
- Lọc ghi chú theo danh mục.

### 3.3. Lưu trữ dữ liệu
- Sử dụng AsyncStorage để lưu danh sách ghi chú.
- Tự động lưu nội dung đang soạn.
- Khôi phục bản nháp khi mở lại ứng dụng.
- Lưu dữ liệu khi ứng dụng chuyển xuống background.

### 3.4. Sao chép và dán
- Sao chép nội dung ghi chú vào Clipboard.
- Dán nội dung từ Clipboard vào ô soạn thảo.

### 3.5. Thao tác vuốt
- Vuốt sang trái để yêu cầu xóa ghi chú.
- Vuốt sang phải để đánh dấu ghi chú quan trọng.
- Hiển thị hộp thoại xác nhận trước khi xóa.

## 4. Mô tả các thành phần giao diện

| Thành phần | Chức năng |
|---|---|
| Header | Hiển thị tên ứng dụng và số lượng ghi chú |
| Search | Tìm kiếm ghi chú |
| CategoryFilter | Lọc ghi chú theo danh mục |
| NoteForm | Nhập, thêm và chỉnh sửa ghi chú |
| NoteCard | Hiển thị thông tin từng ghi chú |
| NoteList | Hiển thị danh sách ghi chú |
| Clipboard | Sao chép và dán nội dung |
| Footer | Hiển thị thông tin ứng dụng |

Lưu ý: Các thành phần giao diện trong phiên bản code hiện tại được tổ chức chủ yếu trong `App.js`; `NoteCard` được xây dựng thành component riêng bên trong file.

## 5. Các API được sử dụng

- **AsyncStorage:** Lưu danh sách ghi chú và nội dung bản nháp trên thiết bị.
- **AppState:** Theo dõi trạng thái ứng dụng và lưu dữ liệu khi chuyển sang background.
- **Clipboard:** Hỗ trợ sao chép và dán nội dung.
- **Keyboard:** Ẩn bàn phím sau khi lưu hoặc đóng thao tác soạn thảo.
- **PanResponder:** Nhận biết thao tác vuốt trái và vuốt phải.
- **Alert:** Hiển thị thông báo và hộp thoại xác nhận xóa trên Android/iOS.

## 6. Hình ảnh minh họa

Bổ sung ảnh chụp màn hình thực tế của ứng dụng vào thư mục `evidence`:

1. Giao diện chính OfflineNoteApp.
2. Giao diện tạo ghi chú.
3. Giao diện chỉnh sửa ghi chú.
4. Giao diện tìm kiếm và phân loại.
5. Hộp thoại xác nhận xóa.
6. Giao diện ghi chú quan trọng.

## 7. Hướng dẫn chạy ứng dụng

1. Truy cập đường dẫn Expo Snack.
2. Mở dự án OfflineNoteApp.
3. Chờ ứng dụng tải và biên dịch.
4. Chạy thử trên thiết bị Android, iOS hoặc trình duyệt Web.

## 8. Link ứng dụng Expo

**Tên ứng dụng:** OfflineNoteApp

**Link Expo Snack:** Dán đường dẫn dự án Expo Snack của bạn tại đây.

## 9. Kết luận

Qua bài thực hành, em đã xây dựng ứng dụng OfflineNoteApp bằng React Native và tìm hiểu cách sử dụng các API để quản lý dữ liệu, lưu trữ ngoại tuyến, xử lý trạng thái ứng dụng, thao tác Clipboard, bàn phím và thao tác vuốt trên giao diện.

Ứng dụng giúp người dùng quản lý ghi chú thuận tiện, đồng thời hỗ trợ lưu và khôi phục dữ liệu khi cần thiết.