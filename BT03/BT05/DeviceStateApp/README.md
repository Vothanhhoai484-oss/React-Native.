
MÔ TẢ BÀI 3 – DEVICE STATE APP (Bt05)
DeviceStateApp là ứng dụng được xây dựng bằng React Native và Expo, sử dụng các API của thiết bị để theo dõi trạng thái hoạt động của ứng dụng và tình trạng kết nối mạng theo thời gian thực.

1. Chức năng chính
Theo dõi trạng thái ứng dụng: Hiển thị ứng dụng đang hoạt động (Active), chạy nền (Background) hoặc tạm dừng (Inactive).

Theo dõi kết nối mạng: Kiểm tra trạng thái kết nối Internet và hiển thị loại mạng như Wi-Fi, mạng di động hoặc không có kết nối.

Hiển thị màu trạng thái: Sử dụng màu xanh khi có kết nối mạng, màu đỏ khi mất kết nối.

Ghi nhận thời gian: Tự động lưu thời điểm ứng dụng chuyển sang chạy nền và quay lại hoạt động.

Lịch sử sự kiện: Hiển thị tối đa 5 sự kiện gần nhất, bao gồm nội dung và thời gian xảy ra.

Tự động cập nhật: Giao diện tự động thay đổi khi trạng thái ứng dụng hoặc kết nối mạng thay đổi.

Quản lý Listener: Tự động đăng ký Listener khi component được tạo và gỡ bỏ Listener khi component bị hủy để tránh rò rỉ bộ nhớ.

2. Các component sử dụng
Component

Chức năng

App.js

Quản lý trạng thái ứng dụng, kết nối mạng và sự kiện

AppStateCard.js

Hiển thị trạng thái hoạt động của ứng dụng

NetworkCard.js

Hiển thị trạng thái và loại kết nối mạng

EventHistory.js

Hiển thị 5 sự kiện gần nhất

3. API và thư viện sử dụng
AppState: Theo dõi trạng thái hoạt động của ứng dụng.

@react-native-community/netinfo: Kiểm tra trạng thái kết nối mạng.

useState: Quản lý dữ liệu và trạng thái giao diện.

useEffect: Đăng ký và gỡ bỏ Listener.

useCallback: Tạo hàm xử lý sự kiện ổn định.

4. Kết quả đạt được
Sau khi hoàn thành, ứng dụng có thể theo dõi trạng thái hoạt động của ứng dụng, phát hiện thay đổi kết nối mạng, ghi nhận thời gian xảy ra sự kiện và cập nhật giao diện tự động. Các Listener được gỡ bỏ khi component unmount, giúp ứng dụng hoạt động ổn định và hạn chế rò rỉ bộ nhớ.

Kết luận: Qua bài thực hành, sinh viên hiểu và vận dụng được các API của React Native để tương tác với trạng thái thiết bị, quản lý sự kiện và xây dựng giao diện có khả năng cập nhật dữ liệu theo thời gian thực.
