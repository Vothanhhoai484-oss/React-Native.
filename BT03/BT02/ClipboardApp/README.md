# MÔ TẢ ỨNG DỤNG CLIPBOARD APP

## 1. Giới thiệu ứng dụng

Clipboard App là ứng dụng được xây dựng bằng React Native và Expo, sử dụng thư viện `expo-clipboard` để thực hiện các thao tác sao chép và dán nội dung văn bản. Ứng dụng có giao diện đơn giản, dễ sử dụng, hỗ trợ người dùng quản lý nội dung văn bản thông qua Clipboard.

## 2. Các chức năng chính

- **Nhập nội dung:** Cho phép người dùng nhập văn bản vào ô TextInput.
- **Sao chép:** Sao chép nội dung văn bản vào Clipboard bằng hàm `Clipboard.setStringAsync()`.
- **Dán:** Đọc nội dung từ Clipboard bằng hàm `Clipboard.getStringAsync()` và hiển thị nội dung đã dán.
- **Xóa:** Xóa nội dung trong ô nhập và phần hiển thị kết quả.
- **Đếm ký tự:** Tự động thống kê số ký tự của văn bản đang nhập và nội dung đã dán.
- **Ẩn bàn phím:** Tự động đóng bàn phím sau khi thực hiện thao tác sao chép hoặc dán.
- **Kiểm tra dữ liệu:** Hiển thị thông báo khi người dùng chưa nhập nội dung hoặc Clipboard không có dữ liệu.

## 3. Công nghệ sử dụng

- React Native: Xây dựng giao diện ứng dụng.
- Expo: Hỗ trợ phát triển và chạy ứng dụng.
- JavaScript: Xử lý các chức năng.
- expo-clipboard: Hỗ trợ sao chép và dán văn bản.
- useState: Quản lý nội dung nhập và nội dung đã sao chép, đã dán.
- StyleSheet: Thiết kế giao diện ứng dụng.

## 4. Nguyên lý hoạt động

Người dùng nhập nội dung văn bản vào ô nhập liệu. Khi nhấn nút Sao chép, ứng dụng kiểm tra dữ liệu, sau đó lưu nội dung vào Clipboard. Khi nhấn nút Dán, ứng dụng đọc dữ liệu từ Clipboard và hiển thị kết quả trên giao diện. Nút Xóa cho phép xóa nội dung nhập và nội dung hiển thị.

## 5. Kết quả đạt được

Sau khi hoàn thành, ứng dụng đáp ứng các yêu cầu của bài thực hành về sử dụng API Clipboard trong React Native. Người dùng có thể nhập, sao chép, dán và xóa văn bản, đồng thời theo dõi số lượng ký tự và nhận thông báo khi thực hiện các thao tác.

**Kết luận:** Qua bài thực hành, sinh viên hiểu được cách sử dụng API Clipboard, quản lý trạng thái bằng useState, xử lý sự kiện và thiết kế giao diện trong React Native.
