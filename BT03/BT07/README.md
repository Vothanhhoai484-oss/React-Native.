
# GPSApp – Ứng dụng theo dõi hành trình GPS

## 1. Giới thiệu

GPSApp là ứng dụng di động được xây dựng bằng React Native và Expo, giúp người dùng xác định vị trí hiện tại, theo dõi sự thay đổi vị trí và tính toán tổng quãng đường di chuyển.

Ứng dụng sử dụng các API của thiết bị để lấy dữ liệu GPS, lưu trữ lịch sử hành trình và sao chép thông tin để chia sẻ.

## 2. Mục tiêu bài thực hành

- Tìm hiểu và sử dụng các API trong React Native.
- Biết cách yêu cầu quyền truy cập vị trí thiết bị.
- Sử dụng Geolocation để lấy tọa độ GPS.
- Theo dõi sự thay đổi vị trí khi ứng dụng hoạt động.
- Tính toán khoảng cách di chuyển giữa các tọa độ.
- Sử dụng AsyncStorage để lưu dữ liệu trên thiết bị.
- Sử dụng Clipboard để sao chép thông tin hành trình.
- Sử dụng AppState để quản lý trạng thái ứng dụng.
- Sử dụng Alert để thông báo và xác nhận thao tác.

## 3. Công nghệ và thư viện sử dụng

- React Native: Xây dựng giao diện ứng dụng di động.
- Expo: Chạy và phát triển ứng dụng.
- expo-location: Truy cập và theo dõi vị trí GPS.
- @react-native-async-storage/async-storage: Lưu lịch sử hành trình và dữ liệu trên thiết bị.
- expo-clipboard: Sao chép tọa độ và thông tin hành trình.
- AppState: Theo dõi trạng thái hoạt động của ứng dụng.
- Alert: Hiển thị thông báo và hộp thoại xác nhận.
- JavaScript: Xây dựng chức năng xử lý ứng dụng.

## 4. Các chức năng chính

### 4.1. Lấy vị trí hiện tại

Ứng dụng yêu cầu người dùng cấp quyền truy cập vị trí. Sau khi được cấp quyền, ứng dụng hiển thị:

- Vĩ độ (Latitude).
- Kinh độ (Longitude).
- Độ chính xác GPS.
- Thời gian ghi nhận vị trí.

### 4.2. Theo dõi hành trình

Người dùng có thể nhấn nút Bắt đầu hành trình để ứng dụng ghi nhận vị trí GPS.

Trong quá trình theo dõi, ứng dụng cập nhật tọa độ và tính toán tổng quãng đường di chuyển dựa trên các điểm GPS thu được.

Người dùng nhấn nút Kết thúc hành trình để hoàn tất và lưu thông tin.

### 4.3. Tính tổng quãng đường

Ứng dụng sử dụng công thức Haversine để tính khoảng cách giữa hai tọa độ địa lý.

Tổng quãng đường được tính bằng cách cộng khoảng cách giữa các điểm GPS liên tiếp.

### 4.4. Lưu lịch sử hành trình

Ứng dụng sử dụng AsyncStorage để lưu thông tin hành trình trên thiết bị, bao gồm:

- Thời gian bắt đầu.
- Thời gian kết thúc.
- Tổng quãng đường.
- Danh sách tọa độ GPS.

Người dùng có thể xem lại, sao chép hoặc xóa lịch sử hành trình.

### 4.5. Sao chép thông tin

Ứng dụng sử dụng Clipboard để sao chép tọa độ hiện tại hoặc toàn bộ thông tin hành trình.

### 4.6. Xử lý quyền vị trí

Nếu người dùng từ chối cấp quyền truy cập vị trí, ứng dụng hiển thị thông báo và hướng dẫn cấp quyền trong phần cài đặt thiết bị khi cần thiết.

### 4.7. Quản lý trạng thái ứng dụng

Ứng dụng sử dụng AppState để nhận biết trạng thái hoạt động, lưu hành trình khi chuyển sang nền và tiếp tục theo dõi khi ứng dụng trở lại trạng thái hoạt động.

## 5. Mô tả các thành phần giao diện

- **Header:** Hiển thị tên GPS TRACKER và trạng thái theo dõi.
- **PermissionBox:** Hiển thị tình trạng cấp quyền truy cập vị trí.
- **LocationBox:** Hiển thị thông tin tọa độ GPS, độ chính xác và thời gian.
- **InfoCard:** Hiển thị từng thông tin vị trí.
- **TripBox:** Hiển thị tổng quãng đường và trạng thái hành trình.
- **HistoryItem:** Hiển thị thông tin từng hành trình đã hoàn thành.
- **HistoryList:** Hiển thị danh sách lịch sử hành trình.
- **Footer:** Hiển thị thông tin ứng dụng.

## 6. Các hàm xử lý quan trọng trong App.js

| Hàm / thành phần | Chức năng |
|---|---|
| calculateDistance | Tính khoảng cách giữa hai tọa độ |
| getCurrentLocation | Xin quyền và lấy vị trí hiện tại |
| handleNewLocation | Xử lý tọa độ GPS mới |
| startWatcher | Bắt đầu theo dõi vị trí |
| startTrip | Bắt đầu hành trình |
| finishTrip | Kết thúc và lưu hành trình |
| saveActiveTrip | Lưu hành trình đang thực hiện |
| copyTrip | Sao chép thông tin hành trình |
| copyCurrentLocation | Sao chép tọa độ hiện tại |
| deleteHistory | Xóa một hành trình |
| InfoCard | Thành phần hiển thị thông tin |
| HistoryItem | Thành phần hiển thị lịch sử |

## 7. Hình ảnh minh chứng

Lưu ảnh chụp giao diện thực tế vào thư mục `screenshots`:

1. `giao-dien-chinh.png` – Giao diện chính của GPSApp.
2. `cap-quyen-vi-tri.png` – Yêu cầu cấp quyền truy cập vị trí.
3. `bat-dau-hanh-trinh.png` – Bắt đầu hành trình.
4. `dang-theo-doi.png` – Hiển thị vị trí và quãng đường đang theo dõi.
5. `ket-thuc-hanh-trinh.png` – Thông báo kết thúc hành trình.
6. `lich-su-hanh-trinh.png` – Danh sách lịch sử hành trình.

## 8. Link ứng dụng

- Tên ứng dụng: GPSApp
- Expo Snack: Dán đường dẫn ứng dụng tại đây.
- GitHub: Dán đường dẫn repository Bt07 tại đây.

## 9. Cách chạy ứng dụng

1. Mở dự án GPSApp trên Expo Snack.
2. Cài đặt các thư viện cần thiết.
3. Chạy ứng dụng bằng Expo Go trên điện thoại.
4. Cấp quyền truy cập vị trí.
5. Nhấn Lấy vị trí hiện tại để xem tọa độ.
6. Nhấn Bắt đầu hành trình để theo dõi.
7. Di chuyển và kiểm tra quãng đường.
8. Nhấn Kết thúc hành trình để lưu lịch sử.
9. Kiểm tra chức năng sao chép thông tin và xem lại lịch sử.

## 10. Kết luận

Thông qua bài thực hành, em đã tìm hiểu và áp dụng các API trong React Native để xây dựng ứng dụng GPSApp.

Ứng dụng giúp em hiểu cách truy cập vị trí thiết bị, theo dõi hành trình, tính toán khoảng cách, lưu trữ dữ liệu và sử dụng Clipboard để sao chép thông tin.

Bài thực hành giúp củng cố kiến thức về React Native, Expo và cách sử dụng các API của thiết bị di động.
