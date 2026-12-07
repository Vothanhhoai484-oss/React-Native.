# GPSApp – Ứng dụng theo dõi hành trình GPS

## 1. Giới thiệu

GPSApp là ứng dụng di động được xây dựng bằng React Native và Expo, hỗ trợ người dùng lấy vị trí hiện tại, theo dõi sự thay đổi tọa độ GPS và tính tổng quãng đường di chuyển.

Ứng dụng sử dụng các API của thiết bị để lấy dữ liệu vị trí, lưu lịch sử hành trình và sao chép thông tin để chia sẻ.

## 2. Thông tin bài thực hành

- Môn học: Lập trình ứng dụng di động React Native
- Bài thực hành: Bài 3 – Sử dụng các API
- Tên ứng dụng: GPSApp
- Repository: React-Native/Bai03/Bt07

## 3. Công nghệ sử dụng

- React Native
- Expo
- JavaScript
- expo-location
- @react-native-async-storage/async-storage
- expo-clipboard
- AppState
- Alert

## 4. Các chức năng chính

1. Yêu cầu quyền truy cập vị trí thiết bị.
2. Hiển thị vĩ độ, kinh độ, độ chính xác và thời gian ghi nhận.
3. Bắt đầu và kết thúc hành trình.
4. Theo dõi sự thay đổi vị trí khi ứng dụng hoạt động.
5. Tính tổng quãng đường di chuyển từ các tọa độ GPS.
6. Lưu lịch sử hành trình trên thiết bị.
7. Sao chép tọa độ và thông tin hành trình.
8. Xử lý trường hợp người dùng từ chối cấp quyền vị trí.

## 5. Mô tả giao diện ứng dụng

### 5.1. Giao diện vị trí hiện tại

Giao diện hiển thị tên ứng dụng GPS TRACKER, trạng thái theo dõi và thông tin vị trí hiện tại.

Các thông tin gồm:
- Vĩ độ (Latitude).
- Kinh độ (Longitude).
- Độ chính xác GPS.
- Thời gian ghi nhận vị trí.

Người dùng có thể nhấn nút Lấy vị trí hiện tại để cập nhật tọa độ và nhấn Sao chép tọa độ để sao chép thông tin.

![Giao diện vị trí hiện tại](screenshots/giao-dien-vi-tri.png)

### 5.2. Giao diện theo dõi hành trình

Khu vực Hành trình hiển thị tổng quãng đường di chuyển, số điểm GPS và trạng thái ứng dụng.

Người dùng nhấn Bắt đầu hành trình để ghi nhận vị trí. Khi muốn kết thúc, người dùng nhấn Kết thúc hành trình để lưu kết quả.

### 5.3. Giao diện lịch sử hành trình

Khu vực Lịch sử hành trình hiển thị các hành trình đã hoàn thành, bao gồm:
- Tổng quãng đường.
- Thời gian bắt đầu.
- Thời gian kết thúc.
- Số điểm GPS đã ghi nhận.

Người dùng có thể sao chép thông tin hoặc xóa từng hành trình.

![Giao diện hành trình và lịch sử](screenshots/hanh-trinh-va-lich-su.png)

## 6. Các API và chức năng xử lý

| API / Hàm | Chức năng |
|---|---|
| expo-location | Lấy và theo dõi vị trí GPS |
| AsyncStorage | Lưu và đọc lịch sử hành trình |
| AppState | Theo dõi trạng thái ứng dụng |
| Clipboard | Sao chép thông tin hành trình |
| Alert | Hiển thị thông báo và xác nhận |
| calculateDistance | Tính khoảng cách giữa hai tọa độ |
| getCurrentLocation | Lấy vị trí hiện tại |
| startTrip | Bắt đầu hành trình |
| finishTrip | Kết thúc và lưu hành trình |
| startWatcher | Theo dõi vị trí GPS |
| copyTrip | Sao chép thông tin hành trình |

## 7. Link ứng dụng

- Tên ứng dụng: GPSApp
- Expo Snack: Dán link Expo Snack tại đây.
- GitHub Bt07: Dán link repository GitHub tại đây.

## 8. Cách chạy ứng dụng

1. Mở dự án GPSApp trên Expo Snack.
2. Cài đặt các thư viện cần thiết.
3. Chạy ứng dụng bằng Expo Go trên điện thoại.
4. Cấp quyền truy cập vị trí.
5. Nhấn Lấy vị trí hiện tại.
6. Nhấn Bắt đầu hành trình.
7. Di chuyển để kiểm tra sự thay đổi tọa độ và quãng đường.
8. Nhấn Kết thúc hành trình.
9. Kiểm tra lịch sử và chức năng sao chép thông tin.

## 9. Kết luận

Thông qua bài thực hành, em đã tìm hiểu và áp dụng các API trong React Native để xây dựng ứng dụng GPSApp.

Ứng dụng giúp em hiểu cách lấy vị trí thiết bị, theo dõi hành trình, tính toán quãng đường, lưu trữ dữ liệu và sao chép thông tin bằng Clipboard.