# SettingsApp – Ứng dụng cài đặt cá nhân

## 1. Giới thiệu

SettingsApp là ứng dụng di động được xây dựng bằng React Native và Expo, cho phép người dùng quản lý thông tin cá nhân và tùy chỉnh các thiết lập của ứng dụng.

Ứng dụng sử dụng AsyncStorage để lưu cấu hình trên thiết bị và tự động khôi phục dữ liệu khi mở lại ứng dụng.

## 2. Thông tin bài thực hành

- Môn học: Lập trình ứng dụng di động React Native
- Bài thực hành: Bài 4 – Cơ sở dữ liệu và lưu trữ trên thiết bị di động
- Tên ứng dụng: SettingsApp
- Repository: React-Native/Bai04/Bt01

## 3. Công nghệ sử dụng

- React Native
- Expo
- JavaScript
- @react-native-async-storage/async-storage

## 4. Các chức năng chính

- Nhập và chỉnh sửa họ tên.
- Nhập và chỉnh sửa email.
- Lựa chọn ngôn ngữ Tiếng Việt hoặc English.
- Thay đổi cỡ chữ Nhỏ, Vừa, Lớn.
- Chuyển đổi giao diện sáng và tối.
- Bật/tắt tùy chọn thông báo bằng Switch.
- Tự động lưu cấu hình bằng AsyncStorage.
- Tự động khôi phục cấu hình khi mở lại ứng dụng.
- Khôi phục cài đặt mặc định có hộp thoại xác nhận.

## 5. Mô tả giao diện ứng dụng

### 5.1. Giao diện thông tin cá nhân

Người dùng có thể nhập họ tên và địa chỉ email vào các ô nhập liệu. Thông tin được lưu tự động trên thiết bị.

### 5.2. Giao diện lựa chọn ngôn ngữ

Cho phép lựa chọn Tiếng Việt hoặc English thông qua các nút lựa chọn.

### 5.3. Giao diện cài đặt cỡ chữ

Cho phép chọn ba kích thước chữ: Nhỏ, Vừa và Lớn. Có khu vực xem trước để người dùng kiểm tra kích thước chữ.

### 5.4. Giao diện sáng và tối

Cho phép bật hoặc tắt chế độ tối bằng Switch. Màu nền và màu chữ được thay đổi theo chế độ đã chọn.

### Hình ảnh minh chứng giao diện

![Giao diện thông tin cá nhân, ngôn ngữ và cỡ chữ](screenshots/thong-tin-ca-nhan.png)

*Hình 1: Giao diện nhập thông tin cá nhân, lựa chọn ngôn ngữ, cỡ chữ và tùy chỉnh giao diện.*

## 6. Các thành phần giao diện

| Thành phần | Chức năng |
|---|---|
| Header | Hiển thị tên SettingsApp |
| Personal Information | Nhập họ tên và email |
| Language | Chọn ngôn ngữ |
| Font Size | Chọn kích thước chữ |
| Dark Mode | Chuyển đổi giao diện sáng/tối |
| Notification | Bật/tắt thông báo |
| Reset Settings | Khôi phục cấu hình mặc định |
| Footer | Hiển thị thông tin ứng dụng |

## 7. Các dòng code quan trọng

- `STORAGE_KEY`: Khóa lưu cấu hình.
- `DEFAULT_SETTINGS`: Khai báo cấu hình mặc định.
- `loadSettings()`: Đọc dữ liệu từ AsyncStorage.
- `updateSetting()`: Cập nhật thông tin cài đặt.
- `AsyncStorage.setItem()`: Lưu cấu hình.
- `AsyncStorage.getItem()`: Đọc cấu hình.
- `AsyncStorage.removeItem()`: Xóa cấu hình đã lưu.
- `resetSettings()`: Khôi phục cài đặt mặc định.

## 8. Link ứng dụng

- Tên ứng dụng: SettingsApp
- Expo Snack: Dán link ứng dụng tại đây.
- GitHub Bt01: Dán link repository tại đây.

## 9. Kiểm thử ứng dụng

1. Nhập họ tên và email.
2. Chọn ngôn ngữ.
3. Thay đổi cỡ chữ.
4. Bật/tắt giao diện tối.
5. Bật/tắt thông báo.
6. Đóng ứng dụng và mở lại để kiểm tra dữ liệu.
7. Nhấn khôi phục mặc định và kiểm tra hộp thoại xác nhận.

## 10. Kết luận

Thông qua bài thực hành, em đã tìm hiểu cách sử dụng AsyncStorage trong React Native để lưu trữ dữ liệu trên thiết bị di động.

Ứng dụng SettingsApp giúp em hiểu cách quản lý trạng thái, lưu và khôi phục cấu hình, thiết kế giao diện cài đặt cá nhân và xây dựng chức năng khôi phục dữ liệu mặc định.