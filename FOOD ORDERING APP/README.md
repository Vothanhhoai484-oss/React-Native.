# 🍔 FOOD ORDERING APP

## 1. Giới thiệu dự án

**FOOD ORDERING APP** là ứng dụng đặt món ăn được xây dựng bằng React Native và Expo.

Ứng dụng cho phép người dùng xem danh sách món ăn, tìm kiếm món ăn, lọc theo danh mục, thêm món vào giỏ hàng, thay đổi số lượng và xác nhận đơn hàng.

Giao diện được thiết kế đơn giản, hiện đại, dễ sử dụng và hiển thị bằng tiếng Việt.

## 2. Thông tin dự án

| Nội dung | Thông tin |
|---|---|
| Tên ứng dụng | FOOD ORDERING APP |
| Nền tảng | React Native |
| Môi trường | Expo / Expo Snack |
| Ngôn ngữ | JavaScript |
| File chính | App.js |
| Giao diện | Tiếng Việt |
| Dữ liệu | Dữ liệu mẫu |
| Backend | Chưa sử dụng |
| Cơ sở dữ liệu | Chưa sử dụng |

## 3. Các chức năng chính

### 3.1. Trang chủ
- Hiển thị danh sách 8 món ăn.
- Hiển thị hình ảnh, tên món ăn và giá tiền.
- Tìm kiếm món ăn theo tên.
- Lọc món ăn theo danh mục.

### 3.2. Danh mục món ăn
Ứng dụng hỗ trợ các danh mục:
- Tất cả
- Cơm
- Món nước
- Bánh mì
- Đồ ăn nhanh
- Đồ uống

### 3.3. Giỏ hàng
- Thêm món ăn vào giỏ hàng.
- Tăng số lượng món ăn.
- Giảm số lượng món ăn.
- Xóa từng món ăn khỏi giỏ hàng.
- Xóa toàn bộ giỏ hàng.
- Tự động tính tổng số lượng và tổng tiền.

### 3.4. Xác nhận đơn hàng
- Hiển thị thông tin đơn hàng.
- Hiển thị tổng tiền cần thanh toán.
- Xác nhận đặt hàng.
- Hiển thị thông báo đặt hàng thành công.
- Hoàn tất đơn hàng và làm trống giỏ hàng.

## 4. Công nghệ sử dụng

- React Native: Xây dựng giao diện ứng dụng.
- Expo: Chạy và kiểm thử ứng dụng.
- JavaScript: Xử lý chức năng.
- useState: Quản lý trạng thái dữ liệu.
- useMemo: Tối ưu việc tính toán dữ liệu.
- StyleSheet: Thiết kế giao diện.
- Image: Hiển thị hình ảnh món ăn.
- Unsplash: Cung cấp hình ảnh món ăn trực tuyến.

## 5. Cấu trúc thư mục

```text
FOOD ORDERING APP/
│
├── assets/
│   └── Hình ảnh tài nguyên
│
├── components/
│   └── Các thành phần giao diện
│
├── evidence/
│   ├── Kết quả 1.png
│   ├── Kết quả 2.png
│   ├── Kết quả 3.png
│   ├── Kết quả 4.png
│   └── Kết quả 5.png
│
├── App.js
├── index.js
├── app.json
├── package.json
├── README.md
├── TRA_LOI.md
└── LICENSE
```

## 6. Hướng dẫn cài đặt và chạy ứng dụng

### Cách 1: Chạy bằng Expo Snack

Bước 1: Truy cập trang web:

https://snack.expo.dev/

Bước 2: Mở dự án FOOD ORDERING APP.

Bước 3: Sao chép mã nguồn trong file App.js.

Bước 4: Dán mã nguồn vào trình soạn thảo Expo Snack.

Bước 5: Chọn thiết bị Web, Android hoặc iOS để chạy ứng dụng.

### Cách 2: Chạy bằng Expo trên máy tính

Yêu cầu:
- Đã cài đặt Node.js.
- Đã cài đặt VS Code.
- Có kết nối Internet.

Mở Terminal tại thư mục dự án và thực hiện:

```bash
npm install
```

Sau đó chạy:

```bash
npx expo start
```

Chọn môi trường Web hoặc quét mã QR bằng ứng dụng Expo Go để kiểm tra trên điện thoại.

**Lưu ý:** Hình ảnh món ăn sử dụng đường dẫn trực tuyến nên cần có kết nối Internet để hiển thị.

## 7. Kết quả thực hiện

Ứng dụng đã xây dựng các chức năng:
- Hiển thị danh sách món ăn.
- Tìm kiếm và lọc món ăn.
- Thêm món ăn vào giỏ hàng.
- Tăng, giảm số lượng món ăn.
- Xóa món ăn và làm trống giỏ hàng.
- Tính tổng tiền tự động.
- Xác nhận và hoàn tất đơn hàng.

Ứng dụng sử dụng dữ liệu mẫu, chưa tích hợp máy chủ, cơ sở dữ liệu hoặc thanh toán trực tuyến thực tế.

## 8. Hình ảnh minh chứng

### Hình 1: Giao diện ứng dụng

![Kết quả 1](./evidence/K%E1%BA%BFt%20qu%E1%BA%A3%201.png)

### Hình 2: Danh sách món ăn

![Kết quả 2](./evidence/K%E1%BA%BFt%20qu%E1%BA%A3%202.png)

### Hình 3: Chức năng giỏ hàng

![Kết quả 3](./evidence/K%E1%BA%BFt%20qu%E1%BA%A3%203.png)

### Hình 4: Chức năng xác nhận đơn hàng

![Kết quả 4](./evidence/K%E1%BA%BFt%20qu%E1%BA%A3%204.png)

### Hình 5: Kết quả hoàn tất đơn hàng

![Kết quả 5](./evidence/K%E1%BA%BFt%20qu%E1%BA%A3%205.png)

## 9. Kết luận

Thông qua dự án FOOD ORDERING APP, em đã vận dụng kiến thức React Native và JavaScript để xây dựng một ứng dụng đặt món ăn cơ bản.

Qua quá trình thực hiện, em hiểu rõ hơn về cách xây dựng giao diện, quản lý state bằng useState, xử lý sự kiện người dùng, hiển thị danh sách dữ liệu và tính toán tổng tiền trong giỏ hàng.

Dự án giúp em củng cố kiến thức lập trình ứng dụng di động và thực hành xây dựng một sản phẩm hoàn chỉnh ở mức cơ bản.

---

**FOOD ORDERING APP**

*React Native Application – 2026*
