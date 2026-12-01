MÔ TẢ ỨNG DỤNG PROFILE APP
1. Giới thiệu
ProfileApp là ứng dụng quản lý thông tin cá nhân sinh viên được xây dựng bằng React Native trên nền tảng Expo. Ứng dụng cho phép người dùng nhập, lưu trữ, xem, cập nhật và xóa thông tin sinh viên.

Ứng dụng sử dụng thư viện AsyncStorage để lưu dữ liệu trực tiếp trên thiết bị, giúp thông tin vẫn được giữ lại khi đóng và mở ứng dụng.
2. Các chức năng chính
1. Nhập thông tin sinh viên
- Nhập mã sinh viên.
- Nhập họ và tên.
- Nhập lớp.
- Nhập địa chỉ email.
- Lựa chọn các sở thích cá nhân như đọc sách, nghe nhạc, du lịch, thể thao, lập trình và chơi game.
2. Kiểm tra dữ liệu
- Kiểm tra các trường thông tin bắt buộc.
- Không cho phép lưu khi thiếu thông tin.
- Kiểm tra định dạng email.
- Yêu cầu chọn ít nhất một sở thích.
3. Lưu thông tin
- Sử dụng AsyncStorage để lưu dữ liệu.
- Chuyển sang màn hình hiển thị hồ sơ sau khi lưu thành công.
- Dữ liệu được lưu dưới dạng JSON.
4. Hiển thị thông tin
- Tự động đọc dữ liệu từ AsyncStorage khi mở ứng dụng.
- Hiển thị đầy đủ thông tin sinh viên đã lưu.
- Hiển thị danh sách sở thích đã chọn.
5. Cập nhật thông tin
- Cho phép chỉnh sửa thông tin sinh viên.
- Tự động điền dữ liệu cũ vào biểu mẫu.
- Lưu lại thông tin mới sau khi cập nhật.
6. Xóa thông tin
- Có nút xóa hồ sơ sinh viên.
- Hiển thị hộp thoại xác nhận trước khi xóa.
- Cho phép chọn Hủy hoặc Xóa.
- Sau khi xóa thành công, ứng dụng quay lại biểu mẫu nhập thông tin.
3. Công nghệ sử dụng
Công nghệ	Công dụng
React Native	Xây dựng giao diện ứng dụng
Expo	Chạy và kiểm thử ứng dụng
JavaScript	Xử lý logic chương trình
AsyncStorage	Lưu trữ dữ liệu cục bộ
React Hooks	Quản lý trạng thái và vòng đời
StyleSheet	Thiết kế giao diện

4. Cấu trúc các thành phần
- App.js: Thành phần chính, quản lý dữ liệu, đọc, lưu, cập nhật và xóa hồ sơ.
- ProfileForm.js: Biểu mẫu nhập và cập nhật thông tin sinh viên.
- ProfileInfo.js: Hiển thị thông tin hồ sơ sinh viên.
- HobbySelector.js: Thành phần lựa chọn nhiều sở thích khác nhau.
5. Kết quả đạt được
Sau khi hoàn thành, ứng dụng ProfileApp có thể quản lý thông tin sinh viên với đầy đủ các chức năng thêm, xem, cập nhật và xóa. Dữ liệu được lưu bằng AsyncStorage và tự động hiển thị khi mở lại ứng dụng.

Ứng dụng có giao diện thân thiện, dễ sử dụng, đồng thời giúp sinh viên thực hành cách sử dụng API lưu trữ dữ liệu trong React Native.
6. Kết luận
Thông qua bài thực hành, em hiểu được cách sử dụng AsyncStorage để lưu trữ và truy xuất dữ liệu trong React Native, cách kiểm tra dữ liệu đầu vào, quản lý trạng thái bằng React Hooks và xây dựng các thành phần giao diện độc lập.

Bài thực hành giúp em củng cố kiến thức về lập trình ứng dụng di động và kỹ năng tổ chức mã nguồn theo từng component.
