
# 🍔 FOOD ORDERING APP

Ứng dụng đặt đồ ăn được xây dựng bằng React Native và Expo.

Ứng dụng cho phép người dùng xem món ăn, tìm kiếm, lọc danh mục, thêm món vào giỏ hàng, quản lý số lượng và xác nhận đặt hàng.

## 1. Giới thiệu

- Tên ứng dụng: Food Ordering App.
- Nền tảng: React Native.
- Công cụ phát triển: Expo Snack / VS Code.
- Ngôn ngữ lập trình: JavaScript.
- Giao diện: React Native StyleSheet.

## 2. Cấu trúc thư mục

```text
react-native-pretest/
│
├── App.js
├── TRA_LOI.md
├── README.md
│
└── evidence/
    ├── KetQua_Luu.png
    └── KetQua_Xoa.png
```

## 3. Yêu cầu cài đặt

Cần chuẩn bị:

- Node.js.
- npm.
- Expo.
- Visual Studio Code (nếu chạy trên máy tính).

Kiểm tra Node.js và npm:

```bash
node -v
npm -v
```

## 4. Cách chạy ứng dụng bằng Expo Snack

Bước 1: Truy cập:

https://snack.expo.dev/

Bước 2: Tạo dự án Expo Snack mới.

Bước 3: Mở file App.js.

Bước 4: Sao chép toàn bộ mã nguồn trong App.js của dự án và dán vào Expo Snack.

Bước 5: Chờ ứng dụng tải và hiển thị giao diện.

Bước 6: Chạy thử các chức năng của ứng dụng.

Lưu ý: Cần có kết nối Internet để hiển thị hình ảnh món ăn từ URL.

## 5. Cách chạy ứng dụng trên máy tính bằng VS Code

Bước 1: Mở thư mục dự án bằng VS Code.

Bước 2: Mở Terminal và chạy lệnh:

```bash
npm install
```

Bước 3: Cài đặt Expo nếu môi trường chưa có:

```bash
npm install expo
```

Bước 4: Khởi chạy dự án:

```bash
npx expo start
```

Bước 5: Quét mã QR bằng ứng dụng Expo Go hoặc mở ứng dụng trên trình duyệt nếu môi trường hỗ trợ.

## 6. Các chức năng của ứng dụng

### Trang chủ
- Hiển thị danh sách món ăn.
- Hiển thị hình ảnh món ăn.
- Hiển thị tên, mô tả và giá tiền.
- Tìm kiếm món ăn.
- Lọc món ăn theo danh mục.

### Giỏ hàng
- Thêm món ăn vào giỏ.
- Tăng số lượng.
- Giảm số lượng.
- Xóa món ăn.
- Xóa toàn bộ giỏ hàng.
- Tính tổng số lượng.
- Tính tổng tiền.

### Đặt hàng
- Kiểm tra giỏ hàng.
- Xác nhận đơn hàng.
- Hiển thị thông báo đặt hàng thành công.
- Xóa giỏ hàng sau khi hoàn tất.

## 7. Hướng dẫn kiểm tra

1. Mở ứng dụng.
2. Chọn một món ăn.
3. Nhấn nút Thêm vào giỏ.
4. Chọn thêm một số món khác.
5. Mở Giỏ hàng.
6. Thử tăng hoặc giảm số lượng.
7. Kiểm tra tổng tiền.
8. Nhấn ĐẶT HÀNG NGAY.
9. Nhấn XÁC NHẬN ĐẶT HÀNG.
10. Kiểm tra thông báo đặt hàng thành công.
11. Nhấn HOÀN TẤT.

## 8. Công nghệ và thư viện

Ứng dụng sử dụng các thành phần có sẵn của React Native:

- View
- Text
- TextInput
- ScrollView
- TouchableOpacity
- Image
- SafeAreaView
- StyleSheet
- StatusBar

Các React Hooks:

- useState
- useMemo

Không yêu cầu cài đặt thư viện giao diện bên ngoài.

## 9. Lưu ý

- Hình ảnh món ăn được lấy từ Internet.
- Dữ liệu món ăn được khai báo trực tiếp trong App.js.
- Đơn hàng được xử lý ở giao diện, chưa kết nối cơ sở dữ liệu.
- Chưa tích hợp thanh toán trực tuyến.

## 10. Thông tin bàn giao

Repository: react-native-pretest

Các tệp:

- App.js: Mã nguồn ứng dụng.
- TRA_LOI.md: Nội dung trả lời bài thực hành.
- README.md: Hướng dẫn chạy ứng dụng.
- evidence/: Ảnh kết quả chạy thử.

GitHub Repository: Bổ sung link sau khi tạo repository.

Mã commit cuối: Bổ sung sau khi hoàn thành.
