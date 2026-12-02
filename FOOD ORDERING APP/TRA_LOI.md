
# BÀI THỰC HÀNH REACT NATIVE
## ỨNG DỤNG ĐẶT ĐỒ ĂN (FOOD ORDERING APP)

## 1. Giới thiệu ứng dụng

Ứng dụng Food Ordering App được xây dựng bằng React Native và Expo.

Ứng dụng hỗ trợ người dùng xem danh sách món ăn, tìm kiếm món ăn, lựa chọn danh mục, thêm món vào giỏ hàng và thực hiện đặt hàng.

Giao diện được thiết kế đơn giản, hiện đại, sử dụng tông màu cam chủ đạo.

## 2. Công nghệ sử dụng

- React Native.
- Expo Snack.
- JavaScript.
- React Hooks: useState, useMemo.
- StyleSheet để thiết kế giao diện.
- Image để hiển thị hình ảnh món ăn.
- ScrollView để hiển thị danh sách.
- TouchableOpacity để xử lý thao tác nhấn.

## 3. Các chức năng chính

### 3.1. Hiển thị danh sách món ăn

Ứng dụng hiển thị danh sách các món ăn gồm:

1. Cơm gà xối mỡ.
2. Phở bò.
3. Bánh mì thịt.
4. Hamburger.
5. Pizza.
6. Gà rán.
7. Trà sữa trân châu.
8. Nước cam.

Mỗi món ăn có hình ảnh, tên món, mô tả, giá tiền và nút thêm vào giỏ hàng.

### 3.2. Tìm kiếm món ăn

Người dùng nhập tên món ăn vào ô tìm kiếm.

Ứng dụng sử dụng hàm filter() để lọc và hiển thị những món ăn phù hợp với từ khóa.

### 3.3. Lọc theo danh mục

Các danh mục gồm:

- Tất cả.
- Cơm.
- Món nước.
- Bánh mì.
- Đồ ăn nhanh.
- Đồ uống.

Khi người dùng chọn một danh mục, ứng dụng chỉ hiển thị các món ăn thuộc danh mục đó.

### 3.4. Thêm món ăn vào giỏ hàng

Khi nhấn nút "+ Thêm vào giỏ", món ăn được thêm vào giỏ hàng.

Nếu món ăn đã tồn tại trong giỏ hàng, ứng dụng tự động tăng số lượng thay vì tạo thêm một dòng mới.

### 3.5. Quản lý giỏ hàng

Người dùng có thể:

- Xem các món ăn đã chọn.
- Tăng số lượng món ăn.
- Giảm số lượng món ăn.
- Xóa từng món ăn.
- Xóa toàn bộ giỏ hàng.

Khi số lượng món ăn giảm về 0, món ăn được tự động xóa khỏi giỏ hàng.

### 3.6. Tính tổng tiền

Ứng dụng sử dụng hàm reduce() để tính tổng số lượng món ăn và tổng tiền thanh toán.

Công thức:

Tổng tiền = Tổng (Giá món ăn × Số lượng)

Giá tiền được định dạng theo đơn vị tiền Việt Nam đồng (đ).

### 3.7. Đặt hàng

Khi nhấn nút "ĐẶT HÀNG NGAY", ứng dụng kiểm tra giỏ hàng.

Nếu giỏ hàng trống, không cho phép đặt hàng.

Nếu giỏ hàng có món ăn, ứng dụng hiển thị giao diện xác nhận đơn hàng.

Người dùng nhấn "XÁC NHẬN ĐẶT HÀNG" để hoàn tất.

### 3.8. Thông báo đặt hàng thành công

Sau khi xác nhận, ứng dụng hiển thị thông báo:

"ĐẶT HÀNG THÀNH CÔNG!"

Thông báo hiển thị tổng số tiền thanh toán.

Khi nhấn "HOÀN TẤT", ứng dụng xóa giỏ hàng và trở về trang chủ.

## 4. Các state được sử dụng

| State | Vai trò |
|---|---|
| screen | Quản lý màn hình trang chủ hoặc giỏ hàng |
| search | Lưu từ khóa tìm kiếm |
| category | Lưu danh mục món ăn đang chọn |
| cart | Lưu danh sách món ăn trong giỏ hàng |
| showConfirm | Điều khiển giao diện xác nhận đặt hàng |
| orderSuccess | Điều khiển thông báo đặt hàng thành công |

## 5. Các hàm xử lý chính

- addToCart(): Thêm món ăn vào giỏ hàng.
- changeQuantity(): Tăng hoặc giảm số lượng.
- removeItem(): Xóa một món ăn.
- clearCart(): Xóa toàn bộ giỏ hàng.
- checkout(): Kiểm tra và bắt đầu đặt hàng.
- confirmOrder(): Xác nhận đơn hàng.
- finishOrder(): Hoàn tất đơn hàng và trở về trang chủ.
- formatPrice(): Định dạng giá tiền.

## 6. Kết quả đạt được

Sau khi hoàn thành, ứng dụng có các chức năng:

- Hiển thị danh sách món ăn kèm hình ảnh.
- Tìm kiếm món ăn.
- Lọc món ăn theo danh mục.
- Thêm món ăn vào giỏ hàng.
- Quản lý số lượng món ăn.
- Xóa món ăn khỏi giỏ hàng.
- Tính tổng số lượng và tổng tiền.
- Xác nhận đặt hàng.
- Hiển thị thông báo đặt hàng thành công.

Ứng dụng chạy trên Expo và có thể kiểm tra trên trình duyệt hoặc thiết bị di động.

## 7. Hạn chế

Đây là ứng dụng thực hành sử dụng dữ liệu mẫu được khai báo trong App.js.

Hình ảnh được tải từ Internet.

Chức năng đặt hàng hiện tại xử lý ở giao diện ứng dụng, chưa kết nối máy chủ, cơ sở dữ liệu hoặc cổng thanh toán trực tuyến.

## 8. Kết luận

Qua bài thực hành, em đã vận dụng kiến thức React Native để xây dựng ứng dụng đặt đồ ăn.

Em đã sử dụng State để quản lý dữ liệu, xử lý sự kiện nhấn nút, hiển thị danh sách, tìm kiếm, lọc dữ liệu và tính toán tổng tiền.

Ứng dụng đáp ứng các chức năng cơ bản của một hệ thống đặt đồ ăn trực tuyến.

## 9. Thông tin bàn giao

Repository: react-native-pretest

Các tệp bàn giao:

- App.js: Mã nguồn ứng dụng.
- TRA_LOI.md: Nội dung trả lời bài thực hành.
- README.md: Hướng dẫn chạy ứng dụng.
- evidence/: Ảnh chụp kết quả chạy thử (nếu có).

Link GitHub: Bổ sung sau khi tạo repository.

Mã commit cuối: Bổ sung sau khi hoàn thành.
